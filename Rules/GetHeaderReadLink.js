/**
* Describe this function...
* @param {IClientAPI} clientAPI
*/
export default function GetHeaderReadLink(context) {
    let actionResult = context.getActionResult('PR_Header');
    if (actionResult) {
        return actionResult.data.readLink;
    }
    return '';
}