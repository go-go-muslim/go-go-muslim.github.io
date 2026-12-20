/* src/story/boot.js
   Boot: start the title screen once the art has loaded (this runs after every file is loaded).
   (All files share one scope and load in the order of src/manifest.json.) */
ARTP.then(()=>startTitle());
