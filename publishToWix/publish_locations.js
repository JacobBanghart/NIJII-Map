const apiKey = "REDACTED_WIX_API_KEY";
const headers = {
  "Content-Type": "application/json",
  Authorization: apiKey,
};

function iconCollection() {
    return axios({
      method: "post",
      url: '"https://www.wixapis.com/wix-data/v2/collections"',
      headers,
      body: {
        id: "locations",
        displayName: "Locations",
        fields: [
          { key: "id", displayName: "id", type: "TEXT" },
          { key: '' }
        ],
        permissions: {
          insert: "ADMIN",
          update: "ADMIN",
          remove: "ADMIN",
          read: "ANYONE",
        },
      },
    });
  }
  

function locationCollection() {
  return axios({
    method: "post",
    url: '"https://www.wixapis.com/wix-data/v2/collections"',
    headers,
    body: {
      id: "locations",
      displayName: "Locations",
      fields: [
        { key: "id", displayName: "id", type: "TEXT" },
        { key: "lat", displayName: "Latitude", type: "NUMBER" },
        { key: "long", displayName: "Longitude", type: "NUMBER" },
        { key: "icon", displayName: "Icon", type: "TEXT" },
      ],
      permissions: {
        insert: "ADMIN",
        update: "ADMIN",
        remove: "ADMIN",
        read: "ANYONE",
      },
    },
  });
}
