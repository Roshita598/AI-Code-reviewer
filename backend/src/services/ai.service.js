const axios = require('axios');
const fs = require('fs');

const SERVICE_ACCOUNT_KEY_FILE = './service-account.json';

// Load credentials
const { client_email, private_key } = JSON.parse(fs.readFileSync(SERVICE_ACCOUNT_KEY_FILE));

// Get OAuth 2.0 Token
const { google } = require('googleapis');
const { JWT } = require('google-auth-library');

async function getAuthToken() {
    const client = new JWT({
        email: client_email,
        key: private_key,
        scopes: ['https://www.googleapis.com/auth/cloud-platform'],
    });

    const tokens = await client.authorize();
    return tokens.access_token;
}

async function predict() {
    const accessToken = await getAuthToken();

    const url = 'https://us-central1-aiplatform.googleapis.com/v1/projects/YOUR_PROJECT_ID/locations/YOUR_LOCATION/endpoints/YOUR_ENDPOINT_ID:predict';

    const data = {
        instances: [
            { /* your input features here */ }
        ]
    };

    const headers = {
        Authorization: `Bearer ${accessToken}`,
    };

    try {
        const response = await axios.post(url, data, { headers });
        console.log('Prediction response:', response.data);
    } catch (error) {
        console.error('Error:', error.response ? error.response.data : error.message);
    }
}

predict();