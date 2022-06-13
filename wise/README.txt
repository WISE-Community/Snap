To run the WISE Snap programs you will need to put the files below into a folder and have that
folder served up by some sort of http server (like WISE). You will not be able to run the html
file directly from your local drive because it needs to make an http request for the xml file.

In this example we will be running
snap-plant-growth.html
with
plant-growth-multiple-instructions-only-water.xml

Here are the files and folders that you need to have served up.
img/* (from /Snap)
manifest.json (from /Snap)
plant-growth-multiple-instructions-only-water.xml (from /Snap/wise/plant-growth)
snap-plant-growth.html (from /Snap/wise/plant-growth)
src/* (from /Snap)
sw.js (from /Snap)

To run the WISE Snap program within an Embedded component in WISE you will put the url below into
the Embedded component url. This example assumes you placed all the necessary files and folders
listed above into /curriculum/shared/snap/v1 on the WISE server.
/curriculum/shared/snap/v1/snap-plant-growth.html?xml=plant-growth-multiple-instructions-only-water.xml

To run the WISE Snap program directly without an Embedded component in WISE, you will access the
html file like this. Make sure you add the standalone=true parameter otherwise it will not work.
http://localhost/curriculum/shared/snap/v1/snap-plant-growth.html?xml=plant-growth-multiple-instructions-only-water.xml&standalone=true
