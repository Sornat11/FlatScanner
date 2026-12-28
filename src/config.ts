import fs from 'fs';
import path from 'path';

const settingsPath = path.join(__dirname, '..', 'settings.json');
let settingsParsed;

try {
    const settingsRaw = fs.readFileSync(settingsPath, 'utf-8');
    settingsParsed = JSON.parse(settingsRaw);
} catch (error) {
    console.error('Błąd podczas ładowania settings.json:', error);
    process.exit(1);
}

export const settings = settingsParsed;
