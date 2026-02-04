/**
 * Ten Six Advanced Sidebar Backend
 */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Ten Six Tools')
    .addItem('Project Command Center', 'showAdvancedSidebar')
    .addSeparator()
    .addItem('Reset Sidebar Cache', 'clearHeaderCache')
    .addToUi();
}

function showAdvancedSidebar() {
  const html = HtmlService.createTemplateFromFile('Sidebar')
    .evaluate()
    .setTitle('Project Command Center')
    .setWidth(350);
  SpreadsheetApp.getUi().showSidebar(html);
}

function clearHeaderCache() {
  PropertiesService.getScriptProperties().deleteAllProperties();
  SpreadsheetApp.getUi().alert("Cache Cleared. Headers will be re-scanned on next load.");
}

/**
 * Returns field definitions including Read-Only status
 */
function getSchema(sheetName) {
  const readOnlyFields = [
    // Fiscal 2025
    "Revenue 2025", "Revenue 2026", "Expected Margin",
    // WIP
    "Estimated Margin ($)", "Estimated Margin (%)", "Change Order Margin", 
    "Revised Contract Value", "Revised Project Costs", 
    "Revised Project Margin ($)", "Revised Project Margin (%)", 
    "Costs to Complete", "Percentage Complete", "Earned Revenue", 
    "Over (Deferred Revenue) / Under (WIP) Billed"
  ];

  return { readOnly: readOnlyFields };
}

/**
 * Reads specific ranges and formats names for the sidebar list
 */
function getAdvancedProjectData() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const res = { "Leads": [], "High Probability": [], "Low Probability": [], "Under Contract": [], "WIP": [] };
  
  // 1. Leads
  const leadSheet = ss.getSheetByName('Leads');
  if (leadSheet) {
    const data = leadSheet.getDataRange().getValues();
    for(let i=1; i<data.length; i++) {
        // Ensure Column C (Lead) or B (Job#) has data to be a valid entry
      if(data[i][2] || data[i][1]) { 
        res["Leads"].push({name: data[i][2] || ("Lead " + data[i][1]), sheet: "Leads", row: i+1, status: "Lead"});
      }
    }
  }

  // 2. Fiscal 2025
  const fiscalSheet = ss.getSheetByName('Fiscal 2025');
  if (fiscalSheet) {
    const data = fiscalSheet.getRange("A:A").getValues().map(r => r[0]);
    const idxUnder = data.indexOf("Projects Under Contract");
    const idxHigh = data.indexOf("Projects - High Probability");
    const idxLow = data.indexOf("Projects - Low Probability");
    const idxLeadMarker = data.indexOf("Leads");

    const getFiscalProjects = (start, end, category, statusLabel) => {
      for(let i=start+1; i<end; i++) {
        if(data[i] && data[i] !== "") {
          res[category].push({name: data[i], sheet: "Fiscal 2025", row: i+1, status: statusLabel});
        }
      }
    };

    if(idxUnder > -1) getFiscalProjects(idxUnder, idxHigh, "Under Contract", "Sold (Projects Under Contract)");
    if(idxHigh > -1) getFiscalProjects(idxHigh, idxLow, "High Probability", "High Probability");
    if(idxLow > -1) getFiscalProjects(idxLow, idxLeadMarker, "Low Probability", "Low Probability");
  }

  // 3. WIP
  const wipSheet = ss.getSheetByName('Work in Progress');
  if (wipSheet) {
    const data = wipSheet.getRange("A5:A").getValues();
    for(let i=0; i<data.length; i++) {
        // Stop if we hit a Total row or empty block at end
      if(data[i][0] && String(data[i][0]).toLowerCase().includes('total')) break; 
      if(data[i][0]) res["WIP"].push({name: data[i][0], sheet: "Work in Progress", row: i+5, status: "Active (WIP)"});
    }
  }
  return res;
}

/**
 * Improved Header Detection with Caching
 */
function getHeadersForStatus(sheetName, status) {
  // 1. Check Cache
  const cacheKey = `HEADERS_${sheetName}_${status || 'DEFAULT'}`;
  const scriptProps = PropertiesService.getScriptProperties();
  const cached = scriptProps.getProperty(cacheKey);
  if (cached) {
    try {
        return JSON.parse(cached);
    } catch(e) { /* ignore corrupt cache */ }
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(sheetName);
  if (!sheet) return [];

  let headerRow = 1;

  if (sheetName === "Work in Progress") {
    headerRow = 3;
  } else if (sheetName === "Leads" || sheetName === "Archive") {
    // Explicitly set Row 1 for Archive to match user requirement
    if (sheetName === "Leads") {
        const headers = ["Date", "Job #", "Lead", "Quote", "Notes"]; 
        scriptProps.setProperty(cacheKey, JSON.stringify(headers));
        return headers;
    }
    headerRow = 1; 
  } else if (sheetName === "Fiscal 2025") {
    const data = sheet.getRange("A:A").getValues();
    headerRow = data.findIndex(r => r[0] === "Projects Under Contract") + 1;
    if (headerRow <= 0) headerRow = 1; 
  }
  
  const lastCol = sheet.getLastColumn() || sheet.getMaxColumns(); 
  const rawHeaders = sheet.getRange(headerRow, 1, 1, lastCol).getValues()[0];
  
  // CRITICAL: Do NOT filter empty headers here. 
  // We need to preserve the array length and indices to match the sheet columns exactly.
  // Filtering causes checking/writing to shift left, misaligning data (e.g. Data for Col 5 goes to Col 4 if Col 2 is empty).
  
  // Cache the RAW headers
  scriptProps.setProperty(cacheKey, JSON.stringify(rawHeaders));
  return rawHeaders;
}

/**
 * Fetches data for Sidebar Form
 */
function getProjectValues(sheetName, row, status) {
  const headers = getHeadersForStatus(sheetName, status);
  if (!headers || headers.length === 0) return null;

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(sheetName);
  const schema = getSchema(sheetName);
  
  // Blank Form
  if (!row || row === 0) {
    // Filter out blank headers for the UI so user doesn't see empty inputs
    return headers
      .map(h => ({ label: h, value: "", isReadOnly: false }))
      .filter(f => f.label !== "");
  }

  const values = sheet.getRange(row, 1, 1, headers.length).getValues()[0];
  
  return headers
    .map((h, i) => {
      let val = values[i] !== undefined ? values[i] : "";
      if (Object.prototype.toString.call(val) === '[object Date]') {
        val = Utilities.formatDate(val, ss.getSpreadsheetTimeZone(), "MM/dd/yyyy");
      }
      return { 
        label: h, 
        value: val,
        isReadOnly: schema.readOnly.includes(h)
      };
    })
    .filter(f => f.label !== ""); // Remove blank fields from UI
}

/**
 * Master Save Function
 */
function saveData(payload, oldSheet, oldRow) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // Unique Name Derivation
  // Sidebar might send data under various keys depending on the status/header
  const nameKeys = ["Project Name", "Projects Under Contract", "Projects - High Probability", "Projects - Low Probability", "Projects", "Lead"];
  
  let rawName = "";
  // 1. Try to find the full name in one of the primary keys
  for (const k of nameKeys) {
    if (payload[k]) {
      rawName = payload[k];
      break;
    }
  }
  
  // 2. Fallback: Construct it if separate Job # and Lead provided (e.g. from Leads sheet)
  if (!rawName) {
      const jobNum = payload["Job #"] || "";
      const leadName = payload["Lead"] || "";
      if (jobNum || leadName) rawName = `${jobNum} ${leadName}`;
  }

  const uniqueName = rawName.trim();

  const targetStatus = payload["Status"];
  let targetSheetName = "Fiscal 2025"; // Default
  if (targetStatus === "Lead") targetSheetName = "Leads";
  else if (targetStatus === "Active (WIP)") targetSheetName = "Work in Progress";
  else if (targetStatus === "Completed/Lost (Archive Sheet)") {
      targetSheetName = "Archive";
      // Auto-populate Date Completed/Lost as string to avoid object issues
      payload["Date Completed/Lost"] = Utilities.formatDate(new Date(), ss.getSpreadsheetTimeZone(), "MM/dd/yyyy");
  }

  const targetSheet = ss.getSheetByName(targetSheetName);

  // 1. Delete Old Row (if exists)
  // We always delete and re-insert to ensure sorting/grouping in Fiscal sheet is correct
  if (oldRow > 0 && oldSheet) {
    const oldS = ss.getSheetByName(oldSheet);
    if(oldS) oldS.deleteRow(oldRow);
  } else if (oldRow > 0) {
      // Fallback if sheet not passed
      ss.getSheetByName(targetSheetName).deleteRow(oldRow);
  }

  // 2. Smart Update/Insert
  smartUpdate(targetSheet, targetStatus, payload, uniqueName);
  
  return "Saved: " + uniqueName;
}

/**
 * Handles Logic for finding empty rows vs inserting new ones
 * AND preserving formulas with native copyTo
 */
function smartUpdate(sheet, status, payload, uniqueName) {
  const sheetName = sheet.getName();
  const headers = getHeadersForStatus(sheetName, status);
  const schema = getSchema(sheetName);

  let targetRow = -1;
  let referenceRowForFormulas = -1;
  let forceFormulaCopy = false;

  // --- STRATEGY: FIND TARGET ROW ---

  if (sheetName === "Work in Progress") {
    const lastRow = sheet.getLastRow();
    const colA = sheet.getRange("A1:A" + lastRow).getValues();
    
    // Find last actual data row (ignoring Totals)
    let totalRowIndex = -1;
    
    for (let i = 4; i < colA.length; i++) {
        const val = String(colA[i][0]).toLowerCase();
        if (val.includes('total')) {
            totalRowIndex = i + 1; // 1-based
            break;
        }
    }
    
    if (totalRowIndex === -1) totalRowIndex = lastRow + 1;

    // Scan for empty space between Row 5 and Total Row
    for (let r=5; r < totalRowIndex; r++) {
       const val = sheet.getRange(r, 1).getValue();
       if (!val) { // Found blank
           targetRow = r;
           break;
       }
    }
    
    if (targetRow === -1) {
        // Insert BEFORE Total Row
        sheet.insertRowBefore(totalRowIndex);
        targetRow = totalRowIndex;
        // Typically copy from the row above the insertion point
        referenceRowForFormulas = totalRowIndex - 1;
        forceFormulaCopy = true;
    } else {
        referenceRowForFormulas = targetRow - 1; 
        if (referenceRowForFormulas < 5) referenceRowForFormulas = -1; 
    }

  } else if (sheetName === "Fiscal 2025") {
    const data = sheet.getRange("A:A").getValues().map(r => r[0]);
    let startIdx = 0;
    let endIdx = data.length;

    const idxUnder = data.indexOf("Projects Under Contract");
    const idxHigh = data.indexOf("Projects - High Probability");
    const idxLow = data.indexOf("Projects - Low Probability");
    const idxLead = data.indexOf("Leads");

    if (status === "Sold (Projects Under Contract)") {
        startIdx = idxUnder;
        endIdx = idxHigh;
    } else if (status === "High Probability") {
        startIdx = idxHigh;
        endIdx = idxLow;
    } else if (status === "Low Probability") {
        startIdx = idxLow;
        endIdx = idxLead;
    }
    
    // Range to check: Header + 2 ... Total Row - 1
    // Total Row is (Next Header Index - 2).
    // Example: Header @ 24 (Idx 23). Total @ 22. End Boundary = 23 - 2 = 21 (Idx). 
    // Row Num = 22.
    // Insert before Row 22? 
    // The user said: "last Project name ... is till 18 row. so add new record in 19 ... 21".
    // "as 22 is the last row ... add new row after 21" (i.e. insert before 22).
    
    // Start scanning AFTER the header row. (StartIdx + 1 is Header Row. StartIdx + 2 IS FIRST DATA ROW)
    // Wait, `indexOf` logic: "Projects Under Contract" is at index 4 (Row 5).
    // StartIdx = 4.
    // ScanStart = 4 + 2 = 6. (Row 6). Correct.
    
    const totalRowIdx = endIdx - 2; // 0-based index of Total Row
    const scanStartRow = startIdx + 2; 
    const totalRowNum = totalRowIdx + 1; // 1-based Total Row
    
    // 1. Scan for Empty "Project Name" (Col A)
    for (let r = scanStartRow; r < totalRowNum; r++) {
         const val = sheet.getRange(r, 1).getValue();
         if (!val) {
             targetRow = r;
             break;
         }
    }
    
    // 2. If no empty found, Insert NEW Row BEFORE Total Row
    if (targetRow === -1) {
        sheet.insertRowBefore(totalRowNum);
        targetRow = totalRowNum;
        referenceRowForFormulas = totalRowNum - 1; // Copy from row above
        forceFormulaCopy = true;
    } else {
        referenceRowForFormulas = targetRow - 1; 
    }

  } else {
    // Leads / Archive
    targetRow = sheet.getLastRow() + 1;
  }

  // --- STRATEGY: COPY FORMULAS NATIVELY ---
  
  const targetRange = sheet.getRange(targetRow, 1, 1, headers.length);

  if (referenceRowForFormulas > 0 && schema.readOnly.length > 0) {
      const sourceRange = sheet.getRange(referenceRowForFormulas, 1, 1, headers.length);
      // Native Copy: Automatically adjusts relative references (A5 -> A6)
      sourceRange.copyTo(targetRange, SpreadsheetApp.CopyPasteType.PASTE_FORMULAS);
      // Wait for copy to finish before reading? Apps Script is synchronous usually.
      SpreadsheetApp.flush(); 
  }

  // --- STRATEGY: OVERWRITE MANUAL VALUES ---
  
  // Read back the row (now containing correct formulas) 
  // We need to mix the Formulas (from copyTo) with Payload (from User)
  const currentFormulas = targetRange.getFormulas()[0]; // Array of strings (e.g. "=A6+B6" or "")
  
  const finalRowData = headers.map((h, i) => {
    // 1. Identity Columns overwrite (ALWAYS Column A / Index 0 for Fiscal/WIP)
    if (sheetName !== "Leads" && i === 0) {
      return uniqueName;
    }

    // 2. Auto-Detect Formula (Prioritize existing formula from copyTo)
    // This handles duplicates (e.g. Col R) effectively if they are calculated fields
    if (currentFormulas && currentFormulas[i] && currentFormulas[i] !== "") {
        return currentFormulas[i];
    }
    
    // 3. Fallback to Schema ReadOnly check (just in case formula wasn't captured but should be protected)
    if (schema.readOnly.includes(h)) {
        return "";
    }

    // 4. User Input
    return payload[h] !== undefined ? payload[h] : "";
  });

  // --- WRITE ---
  // Note: setValues works for both strings (values) and strings starting with '=' (formulas)
  targetRange.setValues([finalRowData]);
}