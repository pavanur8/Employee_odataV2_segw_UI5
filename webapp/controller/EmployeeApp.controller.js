sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox"
], (Controller,
    JSONModel, MessageBox) => {
    "use strict";

    return Controller.extend("com.employee.crud.v2.employeeodatav2segw.controller.EmployeeApp", {
        onInit() {
        },
        onEditPress() {

        },
        onDeletePress(oEvent) {
            var oModel = this.getView().getModel();
            var sPath = oEvent.getSource().getBindingContext().getPath();
            MessageBox.warning("You Want Delete This Employee Record.", {
                actions: [MessageBox.Action.OK, MessageBox.Action.CANCEL],
                emphasizedAction: MessageBox.Action.OK,
                onClose: function (sAction) {
                    if (sAction === "OK") {
                        oModel.remove(sPath, {
                            success: function () {
                                MessageBox.success("Employee Deleted  Sucessfully !");
                            },
                            error: function () {
                                MessageBox.error("Faild to Delete Employee Data !");
                            }
                        });
                    }
                }.bind(this)
            });

        },
        onAddEmployeeBtnPress(oEvent) {
            var oView = this.getView();
            var oDialog = this.getView().byId("addEmployeeDialog");
            var oTable = this.getView().byId('idTable');
            if (!oDialog) {
                oDialog = sap.ui.xmlfragment(oView.getId(), "com.employee.crud.v2.employeeodatav2segw.fragments.addEmployee", this);
                oView.addDependent(oDialog);
            }

            var aEmpArr = [];
            oTable.getItems().map(function (item) {
                aEmpArr.push(item.getBindingContext().getObject().EmpId);
            });

            var nMaxEmpid = Math.max.apply(null, aEmpArr);

            // var obj = {
            //     "EmpId": nMaxEmpid + 1,
            //     "EmpName": "",
            //     "EmpMobilenum": "",
            //     "EmpEmailid": "",
            //     "EmpSalary": "",
            //     "EmpAddress": ""
            // };
            // this.getView().setModel(new JSONModel({
            //     employee: obj
            // }), "EmpAddModel");

            oDialog.open();

            this.byId('inpEmpId').setValue(nMaxEmpid);
        },
        handleDialogClose(oEvent) {
            oEvent.getSource().getParent().close();
        },
        handleAddEmployee: function (oEvent) {

            var oModel = this.getView().getModel();
            // var oEmpModel = this.getView().getModel("EmpAddModel").getData().employee;
            // oEmpModel.EmpId = oEmpModel.EmpId.toString();
            var sEmpId = this.byId("inpEmpId").getValue();
            var sEmpName = this.byId("inpEmpName").getValue();
            var sEmpPhone = this.byId("inpEmpMobile").getValue();
            var sEmpEmail = this.byId("inpEmpEmail").getValue();
            var sEmpSalary = this.byId("inpEmpSalary").getValue();
            var sEmpAddress = this.byId("inpEmpAddress").getValue();

            var obj = {
                "EmpId": sEmpId,
                "EmpName": sEmpName,
                "EmpMobilenum": sEmpPhone,
                "EmpEmailid": sEmpEmail,
                "EmpSalary": sEmpSalary,
                "EmpAddress": sEmpAddress
            };


            var oDialog = this.getView().byId("addEmployeeDialog");
            oModel.create("/EmployeeDataSet", obj, {
                success: function () {
                    MessageBox.success("Employee Data Addedd Sucessfully");
                    oDialog.close();
                },
                error: function () {
                    MessageBox.error("Faild to Save Employee Data !");
                    oDialog.close();
                }
            });

        },
        handleUpdateEmployee (oEvent) {
            var oView = this.getView();
            var oDialog = this.getView().byId('editDialog');
            var oContext = oEvent.getSource().getBindingContext().getObject();
            if (!oDialog) {
                oDialog = sap.ui.xmlfragment(oView.getId(), "com.employee.crud.v2.employeeodatav2segw.fragments.webapp/fragments/EditEmployee.fragments.xml", this);
                oView.addDependent(oDialog);
            }
            oDialog.open();
            this.getView().setModel(new JSONModel({
                employee: oContext
            }), "EmpEditModel");
        }
        

    });
});