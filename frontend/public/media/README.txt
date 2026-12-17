PUT THE WEBSITE'S PHOTOS IN THIS FOLDER
=======================================

1. Copy your image here, e.g.  public/media/home-hero.jpg
   - Use JPG, PNG or WebP. Keep each file under about 500 KB for fast loading.
   - Use simple names: lowercase letters, numbers and dashes, no spaces.

2. Open  src/data/images.js  and change the matching line to:

       homeHero: media("home-hero.jpg"),

That's all. Every page reads its photos from images.js, so you never have to
edit the page files.

(Project photos are different: add those in the Django admin, not here.)
