function injectAdditionalStudentData(studentData) {
  const tracker = ide.getVar('Tracker');
  if (tracker != null) {
    const data = convertTrackerToSeriesData(tracker);
    const id = getId(ide);
    const percentage = getPercentage(ide);
    const series = createSeries(id, id, data, getColorForPercentage(percentage));
    const trial = createTrial(id, id, series);
    studentData.trials = [trial];
  }
}

function convertTrackerToSeriesData(tracker) {
  const series = [];
  for (const dataPointList of tracker.contents) {
    const dataPoint = dataPointList.contents;
    const x = parseInt(dataPoint[0]);
    const y = parseInt(dataPoint[1]);
    series.push([x, y]);
  }
  return series;
}

function createSeries(id, name, data, color = 'blue') {
  return {
    id: id,
    name: name,
    data: data,
    color: color
  };
}

function createTrial(id, name, series) {
  return {
    id: id,
    name: name,
    series: [series]
  };
}

function getId(ide) {
  let id = 'trial';
  try {
    id = `grass-coverage-${ide.getVar('Grass_Coverage')}`;
  } catch (e) {}
  try {
    id = `tree-coverage-${ide.getVar('Tree_Coverage')}`;
  } catch (e) {}
  try {
    id = `reflective-roofs-${ide.getVar('Reflective_Roofs')}`;
  } catch (e) {}
  return id;
}

function getPercentage(ide) {
  let percentage = '';
  try {
    percentage = ide.getVar('Grass_Coverage');
  } catch (e) {}
  try {
    percentage = ide.getVar('Tree_Coverage');
  } catch (e) {}
  try {
    percentage = ide.getVar('Reflective_Roofs');
  } catch (e) {}
  return percentage;
}

function getColorForPercentage(percentage) {
  switch (percentage) {
    case '0%':
      return '#EE6677';
    case '25%':
      return '#CCBB44';
    case '50%':
      return '#4477AA';
    case '75%':
      return '#66CCEE';
    case '100%':
      return '#228833';
  }
}