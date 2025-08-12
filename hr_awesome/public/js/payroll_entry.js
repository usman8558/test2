// File: hr_awesome/hrm/doctype/payroll_entry/payroll_entry.js

frappe.ui.form.on("Payroll Entry", {
    refresh: function(frm) {
        // Add a “Check Attendance” button under the Actions menu
        if (!frm.custom_buttons['Check Attendance']) {
            frm.add_custom_button(__('Check Attendance'), function() {
                frappe.call({
                    method: "hr_awesome.hrm.custom_events.get_employee_attendance_status",
                    args: {
                        payroll_entry_name: frm.doc.name
                    },
                    freeze: true,
                    freeze_message: __("Checking attendance..."),
                    callback: function(r) {
                        if (r.message && r.message.status === "ok") {
                            frm.reload_doc();
                        } else {
                            frappe.msgprint(__("Could not fetch attendance data."));
                        }
                    }
                });
            }, __("Actions"));
        }
    }
});
