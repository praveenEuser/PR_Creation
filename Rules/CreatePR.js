// export default function CreatePR(context) {
//     try {
//         let desc = context.evaluateTargetPath('#Control:FDesc/#Value') || 'MDK';
//         let material = context.evaluateTargetPath('#Control:FMat/#Value');
//         let plant = context.evaluateTargetPath('#Control:FPlant/#Value');
//         let quan = context.evaluateTargetPath('#Control:FQuan/#Value') || '1';
//         let unit = context.evaluateTargetPath('#Control:FUnit/#Value') || 'EA';

//         if (!material || !plant) {
//             return showMsg(context, "Material or Plant is empty!");
//         }

//         let body = JSON.stringify({
//             "PurchaseRequisitionType": "NB",
//             "PurReqnDescription": desc,
//             "to_PurchaseReqnItem": [{
//                 "Material": material,
//                 "Plant": plant,
//                 "RequestedQuantity": quan,
//                 "BaseUnit": unit,
//                 "PurchaseRequisitionPrice": "10.00",
//                 "PurReqnItemCurrency": "EUR"
//             }]
//         });

//         context.getPageProxy().setActionBinding({ "body": body });
//         return context.executeAction("/FL_APP/Actions/PR_SendRequest.action");

//     } catch (err) {
//         return showMsg(context, "Crash: " + err.toString());
//     }
// }
// // 
// function showMsg(context, msg) {
//     return context.executeAction({
//         "Name": "/FL_APP/Actions/GenericError.action",
//         "Properties": { "Message": msg }
//     });
// }