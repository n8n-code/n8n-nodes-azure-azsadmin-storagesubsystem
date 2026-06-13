import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureAzsadminStoragesubsystem implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Azsadmin Storagesubsystem',
                name: 'N8nDevAzureAzsadminStoragesubsystem',
                icon: { light: 'file:./azure-azsadmin-storagesubsystem.png', dark: 'file:./azure-azsadmin-storagesubsystem.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Storage subsystem endpoints and objects.',
                defaults: { name: 'Azure Azsadmin Storagesubsystem' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureAzsadminStoragesubsystemApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
