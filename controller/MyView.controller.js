sap.ui.define([
    "sap/ui/core/mvc/Controller",
     "sap/ui/model/json/JSONModel"
], function(Controller, JSONModel) {
    "use strict";

    return Controller.extend("anteric.info.demo.controller.MyView", {

        onInit: function () {
             var oModel = new JSONModel();
            oModel.loadData("../model/data.json"); 
            // oModel.loadData(jQuery.sap.getModulePath("anteric.info.demo") + "/model/data.json");
            this.getView().setModel(oModel)
            // // oModel.attachRequestCompleted(function(oEvent){
            //     const response = oEvent.getParameter();

            // })

        }
    });
});
