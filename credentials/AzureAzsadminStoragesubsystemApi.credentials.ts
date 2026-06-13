import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureAzsadminStoragesubsystemApi implements ICredentialType {
        name = 'N8nDevAzureAzsadminStoragesubsystemApi';

        displayName = 'Azure Azsadmin Storagesubsystem API';

        icon: Icon = { light: 'file:../nodes/AzureAzsadminStoragesubsystem/azure-azsadmin-storagesubsystem.png', dark: 'file:../nodes/AzureAzsadminStoragesubsystem/azure-azsadmin-storagesubsystem.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Azsadmin Storagesubsystem API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
