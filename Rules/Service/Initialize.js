export default function Initialize(context) {

    // Perform pre data initialization task

    // Initialize all your Data sources
    let _com_fnn_app = context.executeAction('/FL_APP/Actions/com_fnn_app/Service/InitializeOffline.action');

    //You can add more service initialize actions here

    return Promise.all([_com_fnn_app]).then(() => {
        // After Initializing the DB connections

        // Display successful initialization  message to the user
        return context.executeAction({

            "Name": "/FL_APP/Actions/GenericToastMessage.action",
            "Properties": {
                "Message": "Application Services Initialized",
                "Animated": true,
                "Duration": 1,
                "IsIconHidden": true,
                "NumberOfLines": 1
            }
        });
    }).catch(() => {
        return false;
    });
}