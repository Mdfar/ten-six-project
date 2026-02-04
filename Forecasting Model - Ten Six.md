# Forecasting Model \- Ten Six

## [Forecasting Model - Ten Six (Dev Version)](https://docs.google.com/spreadsheets/u/0/d/1YBMiRQPj7OKUro5nvlYq1JdbZaY9v87tazC6swg3FKA/edit)

##  Work in Progress

### **Project Information Fields (Manual Entry/Imported)**

| Field Name | Explanation | Status & Notes |
| ----- | ----- | ----- |
| **Project Name** | The name or ID of the construction project. | **Manual Entry** |
| **Original Contract Value** | The initial agreed-upon price for the project. | **Manual Entry** |
| **Estimated Project Cost** | The initial estimated total cost to complete the project, *before* any change orders. | **Manual Entry** |
| **Change Order Value** | The total increase or decrease in contract value due to approved change orders. | **Manual Entry** |
| **Change Order Costs** | The total increase or decrease in project costs due to approved change orders. | **Manual Entry** |
| **Current Costs to Date/From QBO** | The actual costs incurred on the project up to the current date, likely imported from an accounting system like QuickBooks Online (QBO). | **Imported/Manual Entry** |
| **Actual Cost to Complete/Project Man.** | A potentially manual override or revised estimate for the remaining costs to complete the project, as provided by a Project Manager. | **Manual Entry** |
| **Invoiced to Date/From QBO** | The total amount billed to the client up to the current date, likely imported from an accounting system like QBO. | **Imported/Manual Entry** |

### **Formulated Fields (Calculated)**

| Field Name | Formula | Explanation |
| ----- | ----- | ----- |
| **Estimated Margin ($)/= (B) \- (C)** | `Original Contract Value - Estimated Project Cost` | The absolute profit margin on the project based on initial estimates. |
| **Estimated Margin (%)/= (D) / (B)** | `Estimated Margin ($) / Original Contract Value` | The profit margin as a percentage of the original contract value. |
| **Change Order Margin/= (F) \- (G)** | `Change Order Value - Change Order Costs` | The profit margin generated from change orders. |
| **Revised Contract Value/= (B) \+ (F)** | `Original Contract Value + Change Order Value` | The total contract price after incorporating all change orders. |
| **Revised Project Costs/= (C) \+ (G)** | `Estimated Project Cost + Change Order Costs` | The revised total estimated cost to complete the project. |
| **Revised Project Margin ($)/= (I) \- (J)** | `Revised Contract Value - Revised Project Costs` | The absolute profit margin based on the revised estimates. |
| **Revised Project Margin (%)/= (K) / (I)** | `Revised Project Margin ($) / Revised Contract Value` | The revised profit margin as a percentage of the revised contract value. |
| **Costs to Complete/= (J) \- (L)** | `Revised Project Costs - Current Costs to Date` | The remaining estimated costs needed to complete the project. This is a key forecast calculation. |
| **Percentage Complete (Cost Basis)/= (L) / (J)** | `Current Costs to Date / Revised Project Costs` | The percentage of the project that has been completed, calculated based on the ratio of incurred costs to the total revised estimated cost. |
| **Earned Revenue/= (I) \* (M)** | `Revised Contract Value * Percentage Complete` | The amount of revenue that should be recognized in the accounting system, calculated using the Percentage of Completion method (POC). |
| **Over (Deferred Revenue) / Under (WIP) Billed/= (O) \- (N)** | `Invoiced to Date - Earned Revenue` | This difference indicates the project's billing status: |

**Note on Projected Margin Columns:**

* **Projected Margin ($)**  
* **Projected Margin (%)**

These columns appear to be calculated, but the formula is not explicitly shown in the header. They likely use the **Actual Cost to Complete/Project Man.** column as an input instead of the calculated **Costs to Complete** to provide a final, Project Manager-approved forecast of the margin. The typical formula would be:

* **Projected Margin ($):** Revised Contract Value \- (Current Costs to Date \+ Actual Cost to Complete/Project Man.)  
* **Projected Margin (%):** Projected Margin ($) / Revised Contract Value

## Leads Sheet

The "Leads" table is a simple tracking sheet for potential jobs or projects.

| Field Name | Explanation | Manual/Formulated | Notes |
| ----- | ----- | ----- | ----- |
| **Date** | The date the lead was entered or perhaps the date of the initial inquiry. | Manual Entry | All dates currently show 1/5/2026. |
| **Job \#** | A unique numerical identifier assigned to the potential job. | Manual Entry | This is used to track the lead before it becomes a full project. |
| **Lead** | The name of the client, company, or individual who provided the lead or is the contact for the potential project. | Manual Entry | Examples include "Peter Tsarnas," "GuggenHeim," and "Stacey Caddel." |
| **Quote** | This column is currently blank in the sample data but is intended to hold information about the quotation, such as the quoted amount or the date the quote was sent. | Manual Entry | This is an important status indicator. |
| **Notes** | A brief description or reminder about the scope of the work or details of the inquiry. | Manual Entry | Examples include "Quote to white box space," "Warehouse refresh," and "new Home." |

## Fiscal 2025

This sheet, Fiscal 2025, is a high-level Revenue Forecasting Model that tracks projected revenue and margin for projects over a two-year period (Fiscal 2025 and Fiscal 2026). It summarizes data from current projects and potential future jobs (leads).

The fields can be grouped into Project Identifiers, Monthly Forecasts, and Summary Calculations.

### **Field Explanation and Status**

| Field Name | Status | Explanation & Formula |
| ----- | ----- | ----- |
| **Projects Under Contract** | **Manual Entry** | The name or unique identifier of the project currently under contract. This is the key identifier that links to the detailed financial tracking on the **Work in Progress** sheet. |
| **Contract Amt.** | **Manual Entry** | The current, total value of the project's contract (including any approved change orders). |
| **\[Month\] (Jan, Feb, ..., Dec)** | **Manual Entry** | The projected revenue amount expected to be recognized or billed in that specific month. For the individual project rows, these values are manually entered or based on a pre-determined schedule. |
| **Revenue 2025** and **Revenue 2026** | **Formulated** | **Formula:** `SUM(Monthly Revenue Forecasts for Jan-Dec)` |
| **Expected Margin Percentage** | **Manual Entry** | The estimated profit margin percentage for the entire project, used for high-level margin forecasting. |
| **Expected Margin** | **Formulated** | **Formula:** `Revenue (2025 or 2026) * Expected Margin Percentage` |

## Data Flow

Based on the fields and tables in your spreadsheet—**Leads**, **Work in Progress (WIP)**, and **Fiscal 2025**—the data flow from a potential lead to a finalized, "won" project can be explained as a four-stage lifecycle:The Project Data Lifecycle: From Lead to Won**Stage 1: Lead Identification and Tracking (Leads Sheet)**

This is the starting point for all potential business. The **Leads** sheet is a simple log where new opportunities are first recorded.

* **Initial Entry:** A new job is assigned a unique **Job \#** and logged with a **Date**, the client's **Lead** name, a brief **Notes** description, and an empty **Quote** field.  
* **Purpose:** To manage the top of the sales funnel and ensure all inquiries are tracked.

**Stage 2: Revenue Qualification and Forecasting (Fiscal 2025 Sheet)**

Once a lead is qualified, and a quote is sent, its potential revenue is added to the company's financial forecast on the **Fiscal 2025** sheet.

* **Categorization:** The lead moves from the simple log to one of the probability-weighted categories:  
  * **High Probability:** The sales team is highly confident in winning the job.  
  * **Low Probability:** The job is speculative or has a high barrier to entry.  
* **Forecasting:** The estimated revenue for that job is broken down and entered manually into the monthly columns of the Fiscal 2025 sheet (**Monthly Revenue Forecast**).  
* **Purpose:** To create a rolling forecast of potential future revenue, allowing the company to budget and plan resources based on the likelihood of winning those jobs.

**Stage 3: The "Win" and Detailed Financial Setup (Work in Progress Sheet)**

The job officially becomes a "win" when a contract is signed. At this point, it is moved from the speculative categories on the Fiscal 2025 sheet and begins detailed tracking on the **Work in Progress (WIP)** sheet.

* **Contract Finalization:** The new project is entered into the WIP sheet with its final **Revised Contract Value** and detailed **Estimated Project Cost**.  
* **Financial Tracking:** This sheet becomes the single source of truth for the project's financial health, tracking:  
  * **Actual Costs to Date:** Money spent so far (often imported from an accounting system).  
  * **Invoiced to Date:** Money billed to the client.  
  * **Earned Revenue (Formulated):** Calculated using the Percentage Complete method to determine the revenue that should be recognized.  
* **Purpose:** To manage the project's profitability, monitor cash flow, and ensure accurate revenue recognition throughout the project's life.

**Stage 4: Final Reporting and Margin Tracking (Fiscal 2025 Sheet)**

The "won" project, now a live job in the WIP sheet, is represented in the **Projects Under Contract** section of the Fiscal 2025 sheet.

* **Data Linkage:** The project's current **Contract Amt.** on the Fiscal 2025 sheet is sourced from the **Revised Contract Value** on the WIP sheet.  
* **Final Forecast:** The **Monthly Revenue Forecast** for the project is updated and finalized based on the signed contract and the billing schedule.  
* **Margin Reporting:** The **Expected Margin Percentage** is tracked, allowing the formulated **Expected Margin** to show the total projected profit contribution to the company.  
* **Purpose:** The Fiscal 2025 sheet acts as the executive summary, bringing together the revenue and margin figures for all live projects (WIP) and qualified future jobs (Leads) into a comprehensive financial overview.

## Entry point in the Google sheet:  This implementation plan outlines the creation of a **Master Project Log** to serve as the single entry point (SEP) for all project data. Automation will be handled by using the **Status** column as the trigger to distribute data automatically to the relevant downstream sheets.Implementation Plan for Automated Data FlowPhase 1: Setup the Single Entry Point (SEP)

Create a new sheet titled **Master Project Log**. This sheet will contain every piece of manual data required for the entire forecasting model.

| Column | Data Type | Source/Purpose | Notes (Manually Entered Fields) |
| ----- | ----- | ----- | ----- |
| **A** | **Status** | **Trigger** | Mandatory Dropdown: Lead / Quoting, High / Low Probability, Sold / Active, Complete / Lost |
| **B** | Project Name | Manual | Unique identifier. |
| **C** | Contract Amt. | Manual | The initial or revised contract value. |
| **D** | Est. Project Cost | Manual | Initial estimated cost. |
| **E** | Monthly Revenue Forecast (Jan) | Manual | Manual forecast for this month. (Repeat for Feb–Dec) |
| **F** | Expected Margin % | Manual | PM's estimate of the margin percentage. |
| **G** | Costs To Date | Manual/Imported | Actual costs incurred (Must be manually entered if not connected to QBO). |
| **H** | Invoiced To Date | Manual/Imported | Amount billed so far. |
| **...** | *Other WIP inputs* | Manual | Change Order Values, Change Order Costs, Actual Cost to Complete, etc. |

Phase 2: Automation Logic (Triggering Data Flow)

The downstream sheets (**Leads**, **Fiscal 2025**, **Work in Progress**, **Archive**) will no longer accept manual entries. Instead, they will use array formulas (like `FILTER` or `QUERY` in Google Sheets) to pull only the rows from the **Master Project Log** that match their required status.

| Destination Sheet | Automation Logic (Formula Trigger) | Data Pulled/Action |
| ----- | ----- | ----- |
| **Leads** | **Filter for `Status = "Lead / Quoting"`** | Columns: Project Name, Contract Amt., and Notes/Initial Details. |
| **Fiscal 2025** | **Filter for `Status = "High / Low Probability"` OR `Status = "Sold / Active"`** | Columns: Project Name, Contract Amt., Expected Margin %, and Monthly Revenue Forecasts (E-Z). |
| **Work in Progress (WIP)** | **Filter for `Status = "Sold / Active"`** | *All* Manual Input Columns (B through the end) needed for cost tracking and formulation. |
| **Archive** | **Filter for `Status = "Complete / Lost"`** | All project data, moved to history. |

Phase 3: Project Lifecycle Management

The Project Manager only needs to update the **Status** column in the **Master Project Log** to move the data across the model:

| Project Event | Action in Master Project Log | Automated Result |
| ----- | ----- | ----- |
| **New Inquiry** | Enter data, set **Status** to **Lead / Quoting**. | Data instantly appears on the **Leads** sheet. |
| **Quote Submitted** | Set **Status** to **High / Low Probability**. | Data is automatically *removed* from the Leads sheet and *appears* in the forecast tables on the **Fiscal 2025** sheet. |
| **Contract Signed** | Set **Status** to **Sold / Active**. | Data remains on the **Fiscal 2025** sheet (now in the "Projects Under Contract" section) and *appears* on the **Work in Progress** sheet for detailed financial tracking. |
| **Job Closed** | Set **Status** to **Complete / Lost**. | Data is automatically *removed* from WIP and Fiscal 2025 and *moves* to the **Archive** sheet for historical reference. |

Benefits of this Approach

1. **Single Source of Truth:** All manual data entry occurs only once, eliminating discrepancies between sheets.  
2. **Status Control:** Changing the project status is the only action required to move the project through the entire pipeline.  
3. **Data Integrity:** Calculated fields on the WIP and Fiscal 2025 sheets now rely solely on data from the Master Project Log, ensuring formula consistency.

## Entry point from the Sidebar

This is an excellent idea for simplifying data entry and ensuring compliance with the new workflow. The best way to implement a pop-up or sidebar in Google Sheets is by using **Google Apps Script**, which allows you to create custom user interfaces (UIs) that run directly within your spreadsheet.

Here is an implementation plan for creating a **"Project Data Entry Sidebar"** that serves as the Single Entry Point (SEP).Implementation Plan: Custom Apps Script SidebarPhase 1: Sidebar User Interface (UI) Design

The sidebar will be a simple HTML form loaded by an Apps Script function. It will present a guided form that corresponds directly to the manual entry fields in the **Master Project Log** sheet.

| UI Element | Corresponding Master Log Column | Description |
| ----- | ----- | ----- |
| **Dropdown/Select** | **Status** | The single most important field. Options: Lead / Quoting, High / Low Probability, Sold / Active, Complete / Lost. This selection triggers the data flow. |
| **Text Input** | Project Name | The unique identifier for the job. |
| **Numeric Input** | Contract Amt. | The latest contract value. |
| **Numeric Input** | Est. Project Cost | The initial project cost estimate. |
| **Numeric Input** | Monthly Forecasts | A section with fields for Jan, Feb, Mar, etc., to enter the revenue forecast. |
| **Numeric Input** | Expected Margin % | The estimated profit margin percentage. |
| **Numeric Input** | Costs/Invoiced | Fields for the latest **Costs To Date** and **Invoiced To Date**. |
| **Button** | Submit Data | Executes the Apps Script function to write the data. |

Phase 2: Apps Script Logic (Backend)

The script will contain a function that is triggered when the user clicks the "Submit Data" button in the sidebar.

1. **Data Capture:** The script captures all data entered into the sidebar's form fields.  
2. **Validation:** It checks for mandatory fields (like Project Name and Status) and ensures numerical fields contain valid numbers.  
3. **Find or Create Row:** The script first checks the **Master Project Log** to see if a project with that name already exists.  
   * **If Exists:** It updates the existing row with the new data.  
   * **If New:** It appends a new row to the bottom of the sheet.  
4. **Status-Based Write:** The script ensures the value in the **Status** field is written correctly to the dedicated column (Column A) in the **Master Project Log**.

Phase 3: Automation Trigger

The final step connects the manual entry from the sidebar to the automated filtering logic in your model.

1. **Formulas Remain:** The formulas you set up in the **Fiscal 2025**, **Leads**, and **Work in Progress** sheets (using `FILTER` or `QUERY` to pull based on the **Status** column) remain the primary mechanism for data distribution.  
2. **Instant Update:** As soon as the Apps Script writes or updates a row in the **Master Project Log**, the filter formulas in the downstream sheets immediately recognize the change in the **Status** column and automatically move the project data to the correct sheet.

| User Action in Sidebar | Script Action | Model Result |
| ----- | ----- | ----- |
| Enters a new lead. Clicks Submit. | Writes a new row to Master Log with **Status \= Lead / Quoting**. | **Leads Sheet** filter picks up the new row. |
| Changes Status from "Lead / Quoting" to **"Sold / Active"** and updates contract value. Clicks Submit. | Updates the Status and Contract Amt. in the existing row of the Master Log. | Data is **removed** from the Leads Sheet and **appears** in both the **Fiscal 2025** and **WIP** sheets. |

This custom sidebar approach makes the process highly intuitive, guiding the user only to the fields that require manual input while keeping the data structured and ready for your complex reporting formulas.

The project is completed