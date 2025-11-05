sap.ui.define([
    "sap/ui/model/json/JSONModel",
    "sap/ui/Device"
], 
function (JSONModel, Device) {
    "use strict";

    return {
        /**
         * Provides runtime information for the device the UI5 app is running on as a JSONModel.
         * @returns {sap.ui.model.json.JSONModel} The device model.
         */
        createDeviceModel: function () {
            var oModel = new JSONModel(Device);
            oModel.setDefaultBindingMode("OneWay");
            return oModel;
        },

        /**
         * Creates a JSON model for supplier/contact data.
         * Loads data from model/data.json file.
        //   The data model.
         */
        // createEmployeeModel: function () {
        //     var oModel = new JSONModel();
        //     oModel.loadData("model/data.json"); 
        //     return oModel;
        // }
    };

});
