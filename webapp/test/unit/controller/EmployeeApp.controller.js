/*global QUnit*/

sap.ui.define([
	"com/employee/crud/v2/employeeodatav2segw/controller/EmployeeApp.controller"
], function (Controller) {
	"use strict";

	QUnit.module("EmployeeApp Controller");

	QUnit.test("I should test the EmployeeApp controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
