// Paste into https://script.google.com , then Deploy > New deployment > Web app
// Execute as: Me.  Who has access: Anyone.
const VAULT_NAME = 'change-this-name'; // your family's vault name, in small letters

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    return ContentService.createTextOutput(JSON.stringify(handle(JSON.parse(e.postData.contents))));
  } finally {
    lock.releaseLock();
  }
}

function handle(r) {
  if (r.name !== VAULT_NAME || !r.token) return { error: 'denied' };
  const props = PropertiesService.getScriptProperties();
  const hash = Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, r.token));
  const saved = props.getProperty('hash');
  if (saved && saved !== hash) return { error: 'denied' };
  const id = props.getProperty('file') || '';
  if (r.action === 'get') return { id: id, data: id ? DriveApp.getFileById(id).getBlob().getDataAsString() : '' };
  if (r.action !== 'put' || r.base !== id) return { error: 'conflict' };
  const file = DriveApp.createFile('family.vault', r.data, 'text/plain');
  props.setProperties({ file: file.getId(), hash: hash });
  if (id) DriveApp.getFileById(id).setTrashed(true);
  return { id: file.getId() };
}
