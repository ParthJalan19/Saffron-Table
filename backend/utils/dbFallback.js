const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const FILE_PATH = path.join(DATA_DIR, 'mock_db.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Ensure mock_db.json exists
if (!fs.existsSync(FILE_PATH)) {
  fs.writeFileSync(FILE_PATH, JSON.stringify({
    reservations: [],
    contacts: [],
    newsletters: [],
    events: []
  }, null, 2));
}

const getMockData = () => {
  try {
    const raw = fs.readFileSync(FILE_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    return { reservations: [], contacts: [], newsletters: [], events: [] };
  }
};

const saveMockData = (data) => {
  fs.writeFileSync(FILE_PATH, JSON.stringify(data, null, 2));
};

const mockSave = async (collectionName, dataObj) => {
  const data = getMockData();
  const record = {
    _id: Math.random().toString(36).substring(2, 9),
    ...dataObj,
    createdAt: new Date().toISOString()
  };
  
  if (!data[collectionName]) {
    data[collectionName] = [];
  }
  
  // For newsletters, maintain uniqueness
  if (collectionName === 'newsletters') {
    const exists = data.newsletters.some(n => n.email === dataObj.email);
    if (exists) {
      throw new Error('Email already subscribed');
    }
  }

  data[collectionName].push(record);
  saveMockData(data);
  return record;
};

module.exports = {
  mockSave,
  getMockData
};
