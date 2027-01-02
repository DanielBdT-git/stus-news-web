# 📰 Stus-News-Web
Welcome to the GitHub repository for the Stu's News website! :D</br>
If you don't know what's going on here, this place hosts the source code that runs the website.
If you do, I'll try to make this README as useful as possible :)

## Contributing
If you have any ideas, find any errors, or would like to improve something, feel free to [submit an issue](https://github.com/DanielBdT-git/stus-news-web/issues/new) or [fork this repo](https://github.com/DanielBdT-git/stus-news-web/fork) and make a pull request. I'll do my best to keep in touch and maybe I'll merge your stuff :)<br>
(please don't use AI though)

## Uploading Stories
Until I get the CMS up and running, contributors can simply upload a markdown file in `/src/pages/stories`. If you want to do so and are not a contributor, you may [fork the repo](https://github.com/DanielBdT-git/stus-news-web/fork) and submit a pull request.

Here's how to upload stories manually:
1. Either come right back to this GitHub repo or clone it in your terminal and `cd` into it.<br>
2. Make sure you're in the "**uploads**" branch.
    - If you're using your browser, it's in the top-left somewhere.
    - If you're using your terminal, use `git checkout uploads`.<br>
3. Head to `/public/story_images` and place your image there if you want to upload one. The WebP image format is strongly encouraged as it tends to load faster. You may also use an image from the internet; that will come back in step 5.
    - If you're using your browser, click "Add file" and choose "Upload files."<br>
4. Head to `/src/pages/stories` and make a new file named `[week_number]-[story_number]-[title].md`, which would look something like: `3-2-story-title.md`. Make sure you keep the entire title lowercase and use hyphens instead of spaces. Note that this naming scheme is temporary and I will get rid of week/story numbers in the near future. This just makes it easier for me while the site is in development.
    - If you're using your browser, click "Add file" in the `stories` folder.
    - If you're using your terminal, just make the file at that directory.<br>
5. Paste the [template](#markdown-template) into the file and fill in every data field *except `layout`*.
    - `image.url` can take either a web link (obtained through "copy image link") **or** a filepath relative to `/public`. For example, an image at `/public/story_images/image.webp` is entered as `url: /story_images/image.webp` in the markdown file.
    - You may omit `credits.sources` if you did not use any. In that case, delete that entire line.
    - If either of the boolean fields are false, you may choose to delete that line.<br>
6. Commit (and push if using your terminal) your changes to the "uploads" branch.
> [!important]
> Remember to `git pull` before doing anything if you're using your terminal.

### What happens next
Once all that is done, I will review and (hopefully) merge your story into the "main" branch to publish it 😄

### Markdown Template
```md
---
layout: "/src/layouts/StoryLayout.astro"
title: "Story Title"
opinion: false
top: false
author: "Author's Name"
date: YYYY/MM/DD
image:
  url: "https://example.com/image"
  alt: "Describe the image"
credits:
  image: "Where you got it / who took it"
  sources: ["https://source.com/article"]
---
This is where the actual story goes.
```
### Frontmatter schema:
|Property|Type|Use|
|-|-|-|
|`layout`|astro file|Defines styles used with that markdown story. Don't touch this one.|
|`title`|string|Title of the story. Try to keep this short.|
|`opinion`|boolean|(*optional*) Defines whether to display the "opinion" tag on the story.|
|`top`|boolean|(*optional*) Defines whether that story is the big one on the home page. This should be the same as the first story on the paper copy.|
|`author`|string|Author of the story. Use full names and proper capitalization.|
|`date`|date|Publication date of the issue, so all stories from the same week will have the same `date`|
|`image.url`|URL or file path|As specified above, defines the path to the story image. Takes either a web link or a path relative to `public\`|
|`image.alt`|string|Image alt text for accessibility purposes. Keep this consice.|
|`credits.image`|string|Who took the photo and/or where you got it. If a team member took it, just list them.|
|`credits.sources`|array of URLs|(*optional*) List of web sources used in the story.|

## Development
The website is built with the [Astro framework](https://astro.build). You can read their docs [here](https://docs.astro.build).</br>
I'm also planning to use [Pages CMS](https://pagescms.org/) to make adding content super easy :)

Here's a list of essential commands for development in case you want to contribute. Make sure you have nodejs and npm installed on your machine and that you're currently in the project directory (`.../stus-news-web`) when you run these.
|🧑‍💻 Command|Function|
|-------|-------|
|`npm install`|Install all dependencies|
|`npm run dev`|Start the live dev server|
|`npm run build`|Build the project into the `dist` folder|
|`npm run preview`|Preview what's in the `dist` folder|

## Deployment
I'll be using Vercel to deploy the website and I'll probably buy a domain from [Web Hosting Canada](https://whc.ca/en). While the site is still in development, it'll be deployed as https://stus-news-web.vercel.app, which will also be used as a fallback in case I encounter any issues with the custom .ca domain.

Since the NWPSA wants to own the official domain (not the vercel one), I might end up moving the building process from vercel to WHC when it's ready. 

## Tasks
|📋Item|Status|
|----|------|
|Initial Setup|🟢 done|
|News|🟢 done|
|Mobile Layout|🟢 done|
|Pages CMS|🟡 working|
|Accessibility|🔴 to do|
|Comics|🔴 to do|
|Games|🔴 to do|
|Newsletter|🔴 to do|
|Donations|🔴 to do?|

## License
The MIT license only applies to the source code, so feel free to use the code as you wish. However, NWPSA Stu's News reserves all the rights to the original content (so not the images that we took from the internet).
