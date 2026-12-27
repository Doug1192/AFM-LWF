# AFM – Living Word Fellowship website

A fast, mobile-friendly church website. It uses plain HTML, CSS and JavaScript, so there's nothing to install and no monthly platform fee.

## Pages
| File | Page |
|---|---|
| `index.html` | Home: welcome message, mission, service times, Zoom, latest gallery, social links |
| `about.html` | Mission, values, Pastor Richard & First Lady Eugene Matarise |
| `sunday-school.html` | Kids page with Mark 10:14, age-group cohorts and a photo wall |
| `gallery.html` | Every service and event, sorted by date, with filters, search and a video player |
| `visit.html` | Service times, weekly Zoom details, address, map and directions |

## Updating the site (no coding needed)

### 1. Church details: `assets/js/site-config.js`
Service times, Zoom link, address, phone, email and social media links all live in this one file. Fill in a value and every page updates. Anything left as `""` shows *"To be confirmed"*, and social links left empty are hidden.

### 2. Adding a Sunday to the gallery: `assets/js/gallery-data.js`
1. Create a folder named after the date, e.g. `images/gallery/2027-01-03/`.
2. Put that Sunday's photos in it (JPG; resize to about 1600px wide so they load quickly).
3. Upload the service video to YouTube and copy its link.
4. Copy the TEMPLATE at the top of `gallery-data.js`, paste it at the top of the list and fill it in.

The newest services show first. Each album gets a date stamp and is grouped by month. Visitors can filter by category, year and photos/videos, and every album has its own link to share (e.g. `gallery.html#2027-01-03-sunday-service`).

### 3. Photos you can swap
| File | Where it shows |
|---|---|
| `images/hero.jpg` | Big home page banner |
| `images/leadership/pastor.jpg` | Pastor Richard's photo on the About page (square works best) |
| `images/leadership/first-lady.jpg` | First Lady Eugene's photo on the About page |
| `images/logo.png`, `logo-512.png` | Logo in the header, footer and watermark |

## Putting it online (free options)
- **Netlify Drop:** go to app.netlify.com/drop and drag the whole `afm-lwf-website` folder onto the page. You get a link instantly and can connect a domain like `afmlwf.org` later.
- **GitHub Pages:** push the folder to a GitHub repository and turn on Pages in its Settings.

Either one gives you free HTTPS. A custom domain costs about $12–20 a year.

## Before you go live
- [ ] Fill in `site-config.js` (times, Zoom, address, phone, email, social links)
- [ ] Add the dates to the two existing albums in `gallery-data.js`
- [ ] Add the leadership photos
- [ ] Have church leadership approve the welcome message, mission and Sunday School wording (written as drafts)
- [ ] Confirm the Sunday School age groups (Little Lambs / Juniors / Pre-teens)
- [ ] Make sure parents are happy for their children's photos to appear online

---

## Project notes (for anyone picking this up later)
You don't need the original prompt. These files are the whole site. To change something, edit the files directly, or give the zip to an assistant or a developer along with these notes.

**Decisions already made**
- The church name is **Living *Word* Fellowship** (as on the logo), not "World".
- The colors come from the logo: royal blue, gold and cross red.
- Sunday Service and Sunday School: Sundays 10:00 AM – 12:00 PM.
- Address: 11400 Old Cabin Road, Creve Coeur, MO 63141 (the flyers say "Olde Cabin Rd", so check which is right).
- Zoom: Meeting ID 938 4411 2154, passcode 870289. Counselling & Prayer Line: +1 (314) 685-7499.
- Social: Facebook (profile id 61573853428576) and Instagram @afm_lwf_usa.
- Sunday School page verse: Mark 10:14 (NIV wording).
- The pastor's hand was painted out of the First Lady's portrait (`images/leadership/first-lady.jpg`), so keep that edited file.
- Home page banner slideshow: the 4 photos listed at the top of `index.html` (`hero-slides`).

**Still to do**
- Zoom meeting day and time (`site-config.js` → `zoom`)
- YouTube channel link (`site-config.js` → `social.youtube`)
- Church email (`site-config.js` → `contact.email`)
- Dates for the two photo albums (`gallery-data.js`)
- Leadership to approve the drafted wording: welcome message, mission, leadership bios, Sunday School age groups
- Parents' consent for children's photos
- Choose hosting and a domain name (see "Putting it online" above)

**Draft preview link:** https://claude.ai/artifact/5TxkD7WAVC2XqM9iU3mJ6Z
