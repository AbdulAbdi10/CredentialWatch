// Run in a new standalone Google Apps Script project under the owner's account.
function setupCredentialEntry() {
  const props = PropertiesService.getScriptProperties();
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    let sheetId = props.getProperty('sheetId');
    if (!sheetId) {
      const ss = SpreadsheetApp.create('CredentialWatch - Responses');
      sheetId = ss.getId();
      props.setProperty('sheetId', sheetId);
      ss.setSpreadsheetLocale('en_US');
      ss.setSpreadsheetTimeZone('America/Chicago');
      ss.getSheets()[0].setName('Instructions').getRange('A1').setValue('Download the Form Responses tab as CSV for CredentialWatch. Use fictional records only.');
    }
    let id = props.getProperty('formId');
    if (!id) {
      id = FormApp.create('CredentialEntry', false).getId();
      props.setProperty('formId', id);
    }
    const form = FormApp.openById(id);
    const titles = form.getItems().map(item => item.getTitle());
    if (!titles.includes('Employee')) form.addTextItem().setTitle('Employee').setHelpText('Fictional name or demo ID only').setRequired(true);
    if (!titles.includes('Credential')) form.addTextItem().setTitle('Credential').setHelpText('For example, CPR certification').setRequired(true);
    if (!titles.includes('Due date')) form.addDateItem().setTitle('Due date').setIncludesYear(true).setRequired(true);
    form.setDescription('CredentialWatch demo. Use invented data only. Never enter patient or actual personnel information.');
    form.setPublishingSummary(false);
    form.setConfirmationMessage('Your credential entry has been recorded. The dashboard needs a fresh CSV import to reflect changes.');
    if (!props.getProperty('linked')) {
      form.setDestination(FormApp.DestinationType.SPREADSHEET,sheetId);
      props.setProperty('linked','yes');
    }
    if (form.getDestinationId() !== sheetId) throw Error('Response destination changed. Check the linked Sheet.');
    console.log('Form editor (private) '+form.getEditUrl());
    console.log('Responses (private) '+SpreadsheetApp.openById(sheetId).getUrl());
    console.log('config.js line follows. Publish the form for intended testers first.');
    console.log('const FORM_URL = '+JSON.stringify(form.getPublishedUrl())+';');
  } finally {lock.releaseLock();}
}
