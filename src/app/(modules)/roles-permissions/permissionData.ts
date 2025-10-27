const permissionsData = [

     {

      moduleName: "Settings",

      expanded: false,

      children: [

        {

          moduleName: "Roles & Permissions",

          fullaccess: false,

          create: false,

          view: false,

          edit: false,

          delete: false,    

          // export: false,
          // import: false,

           angularPermissions: {
            CanUserEditOwnPermissions: false,
            CanUserEditPermissionsOfSameRole: false,
            canUserViewSubscriptionDetails: false,
            

          },  

        },

         

         {

          moduleName: "Users",

          fullaccess: false,

          create: false,

          view: false,

          edit: false,

          delete: false,

           export: false,
           import: false,

        },

       

         {

          moduleName: "Vendors",

          fullaccess: false,

          create: false,

          view: false,

          edit: false,

          delete: false,

           export: false,
           import: false,

        },

         {

            moduleName: "Dashboard",

            view: false,

            // export: false,

        },

      ],

    },

    {

       

      moduleName: "Organisation Profile",

      expanded: false,

      children: [

        {

          moduleName: "Organization Profile",

          fullaccess: false,

          create:false,

          edit:false,

          view: false,

          angularPermissions: {

            canUserViewSubscriptionDetails: false,

          },

        },

        {

          moduleName: "Branch & Locations",

          fullaccess: false,

          create: false,

          view: false,

          edit: false,

          delete: false,
          // import: false,

          // export: false,

        },

        {

            moduleName: "Department",

            fullaccess: false,

            create: false,

            view: false,

            edit: false,

            delete: false,

            // export: false,
            // import: false,

        },

        {

            moduleName: "Designation",

            fullaccess: false,

            create: false,

            view: false,

            edit: false,

            delete: false,

            // export: false,
            // import: false,

        },

        {

          moduleName: "Subscriptions",

          fullaccess: false,

          create: false,

          view: false,

          edit: false,

          delete: false,

          // export: false,

        },

 

      ],

    },

    {

      moduleName: "Asset",

      expanded: false,

      children: [

       

        {

          moduleName: "Asset",

          fullaccess: false,

          create: false,

          view: false,

          edit: false,

          delete: false,

          import: false,

           export: false,

        },

        {

            moduleName: "Stock",

            fullaccess: false,

            create: false,

            view: false,

            edit: false,

            delete: false,

            import: false,

             export: false,

        },

        {

          moduleName: "Asset Allocation",

          fullaccess: false,

          create: false,

          view: false,

          edit: false,

          delete: false,

          import: false,

          // export: false,

          angularPermissions: {

             canUserReturnAsset: false,

          },

      },

       {

          moduleName: "Asset Transfer",

          fullaccess: false,

          create: false,

          view: false,

          edit: false,

          delete: false,

          import: false,

          // export: false,

      },

       {

          moduleName: "Detail View",

          fullaccess: false,

          create: false,

          view: false,

          edit: false,

          delete: false,

          // import: false,

          // export: false,

          angularPermissions: {

            canUserViewOtherStaffProfile: false,

          },

      },

      {

          moduleName: "Category, Sub-Category & Items",

          fullaccess: false,

          create: false,

          view: false,

          edit: false,

          delete: false,

           export: false,

           import:false,

            angularPermissions: {

            canUserMapAssetToAsset: false,

          },

        },

         {

          moduleName: "Fields",

          fullaccess: false,

          create: false,

          view: false,

          // edit: false,

          delete: false,

           angularPermissions: {

            canUserMapFieldsToItems: false,

          },

          //  export: false,
          //   import:false,

        },

        {

            moduleName: "Status",

            fullaccess: false,

            create: false,

            view: false,

            edit: false,

            delete: false,
             import:false,

            export: false,

        },

        {

            moduleName: "Ownership Mode",

            fullaccess: false,

            create: false,

            view: false,

            edit: false,

            delete: false,
             import:false,

            export: false,

        },

        {

          moduleName: "Working Status",

          fullaccess: false,

          create: false,

          view: false,

          edit: false,

          delete: false,
           import:false,

           export: false,

        },

      ],

    },

    // {

    //   moduleName: "Report & Auditing",

    //   expanded: false,

    //   children: [

    //     {

    //       moduleName: "Audit Reconcile",

    //       fullaccess: false,

    //       create: false,

    //       view: false,

    //       edit: false,

    //       delete: false,

    //       // export: false,

    //     },

    //       {

    //       moduleName: "Audit Reconcile Confirm",

    //       fullaccess: false,

    //       create: false,

    //       view: false,

    //       edit: false,

    //       delete: false,

    //       // export: false,

    //     },

    //       {

    //       moduleName: "Audit Window",

    //       fullaccess: false,

    //       create: false,

    //       view: false,

    //       edit: false,

    //       delete: false,

    //       // export: false,

    //     },

    //   ],

    // },

   

    // {

    //   moduleName: "Depreciation",

    //   expanded: false,

    //   children: [

    //     {

    //       moduleName: "Calculate",

    //       fullaccess: false,

    //       create: false,

    //       view: false,

    //       edit: false,

    //       delete: false,

    //       export: false,

         

    //     },

    //     {

    //       moduleName: "Class Selection",

    //       fullaccess: false,

    //       create: false,

    //       view: false,

    //       edit: false,

    //       delete: false,

         

    //     },

    //     {

    //       moduleName: "Dispose",

    //       fullaccess: false,

    //       create: false,

    //       view: false,

    //       edit: false,

    //       delete: false,

    //       export: false,

    //     },

    //     {

    //       moduleName: "Dispose Reason",

    //       fullaccess: false,

    //       create: false,

    //       view: false,

    //       edit: false,

    //       delete: false,

    //       export: false,

    //     },

       

       

     

    //   ],

    // },

   

  ];

 

  export default permissionsData;

 