
var wiseAPI;

function initializeWiseIntegration() {
  wiseAPI = new WISEAPI();
  wiseAPI.handleComponentStateMessage = (message) => {
    if (message.componentState == null) {
      loadModelFromXMLParameter();
    } else {
      loadModelFromStudentData(message.componentState.studentData);
    }
  };
  if (getURLParameters('standalone') === 'true') {
    loadModelFromXMLParameter();
  }
  makeResetButton();
  wiseAPI.sendApplicationInitializedMessage();
}

function loadModelFromXMLParameter() {
  const xmlFileName = getURLParameters('xml');
  fetch(`${xmlFileName}`)
    .then((response) => response.text())
    .then((text) => {
      ide.openProjectString(text);
    });
}

function getURLParameters(key) {
  const parameters = {};
  window.location.search.replace(/[?&]+([^=&]+)=([^&]*)/gi, function (str, key, value) {
    parameters[key] = value;
  });
  return key ? parameters[key] : parameters;
}

function loadModelFromStudentData(studentData) {
  ide.openMediaString(studentData.media);
  ide.openProjectString(studentData.xml);
}

function setupResetButtonIfNecessary() {
  if (!isResetButtonInitialized()) {
    makeResetButton();
  }
}

function isResetButtonInitialized() {
  for (const ideChild of ide.children) {
    if (ideChild.constructor.name === 'ScrollFrameMorph') {
      for (const scrollFrameMorphChild of ideChild.children) {
        if (scrollFrameMorphChild.constructor.name === 'AlignmentMorph') {
          for (const alignmentMorphChild of scrollFrameMorphChild.children) {
            if (
              alignmentMorphChild.constructor.name === 'PushButtonMorph' &&
              alignmentMorphChild.label.text === 'Reset'
            ) {
              return true;
            }
          }
        }
      }
    }
  }
  return false;
}

function makeResetButton() {
  ide.children[6].toolBar.add(
    new PushButtonMorph(
      ide.children[6],
      () => {
        reset();
      },
      'Reset'
    )
  );
  ide.children[6].toolBar.fixLayout();
  ide.children[6].adjustToolBar();
}

function reset() {
  loadModelFromXMLParameter();
}

function setupSaveToWiseMessageListenerIfNecessary() {
  if (!isSaveToWiseMessageListenerInitialized()) {
    initializeSaveToWiseMessageListener();
  }
}

function isSaveToWiseMessageListenerInitialized() {
  return ide.stage.messageCallbacks['Save_To_WISE'] != null;
}

function initializeSaveToWiseMessageListener() {
  ide.addMessageListener('Save_To_WISE', (e) => {
    const studentData = ide.buildProjectRequest();
    if (typeof injectAdditionalStudentData !== 'undefined') {
      injectAdditionalStudentData(studentData);
    }
    saveToWISE(studentData);
  });
}

function saveToWISE(snapData) {
  const componentState = wiseAPI.createComponentState(snapData, 'studentDataChanged');
  componentState.studentData.type = 'snap';
  try {
    wiseAPI.sendMessageToParent(componentState);
  } catch (err) {
    console.log('not posted');
  }
}
