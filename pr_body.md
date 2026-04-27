### Description
This PR introduces the core infrastructure for generating and adjusting employee payrolls dynamically before submitting them for formal approval. It bridges the gap between raw contract data and the final processed payrolls for a given period.

### Key Changes
- **Automated Default Generation:** 
  - Added the `generateTeamPayrolls` backend utility.
  - HR Managers can now click **"Generate Payroll for All Employees"** when an empty state is detected. This fetches all active employees under the enterprise and automatically spins up drafted payroll records based on their `salary_base`.
  - Added a **"Re-Sync"** button to allow HR to fetch newly onboarded employees mid-cycle.
- **Manual Adjustments (Additions & Deductions):**
  - Added `updatePayrollAmounts` to handle precise net-salary recalculations based on manual bonuses or deductions.
  - Empowered HR Managers and Company Admins with an interactive edit modal accessible directly from the payroll data table. 
  - Locked the ability to perform manual adjustments once a payroll transitions out of the `draft` state (i.e. once submitted or approved) to ensure audit accuracy.
- **Bulk Submission:**
  - Upgraded the "Submit Payroll for Approval" button to execute `submitPayrollBatch`, changing all drafted payrolls for the cycle into `pending` records ready for Company Admin review.
- **Security & RLS Fixes:**
  - Fixed a strict Row Level Security policy (`payrolls_admin_hr_all`) that was preventing bulk inserts due to the `same_entreprise_employee` evaluation firing too early on drafted rows. Included the raw SQL fix in the codebase (`fix_payroll_rls.sql`).

### How to Test
1. As an HR Manager, navigate to the **Payroll** module.
2. If no payrolls exist for the cycle, click **"Generate Payroll for All Employees"**. Verification should show that all active employees are securely created.
3. Click the **Edit (pencil)** icon next to any employee and apply a Bonus or Deduction. Ensure the Net Salary dynamically updates. 
4. Click **"Submit Payroll for Approval"** and verify that the rows lock and transitions to `Submitted`.
