# Art Portfolio (free GitHub Pages version)

A portfolio site for paintings, drawings, urban photography, architectural designs and 3D models.
It's hosted **free** on GitHub Pages, and you update it from a private **admin page** in your browser.
Nothing to install.

* **Pages:** All Work, Paintings, Drawings, Urban Photography, Architectural Designs, 3D Models, About, Contact
* **Admin:** `your-site/admin`. Add, edit and delete artwork and edit your bio. Only you can log in.
* **Contact:** a form that emails you (free, via Formspree), plus a plain email link.

Setup takes about 20 minutes, once. Follow the steps in order.

---

## Step 1: Create a GitHub account and repository

1. Sign up at https://github.com (free) if you don't have an account. Remember your **username**.
2. Click the **+** at the top right → **New repository**.
3. **Repository name:** type exactly `YOUR-USERNAME.github.io` (your real username, all lowercase).
   For example, if your username is `colinart`, name it `colinart.github.io`.
   This gives you the address `https://colinart.github.io`.
4. Choose **Public**. Free GitHub Pages needs a public repository.
5. Click **Create repository**.

## Step 2: Upload the site files

1. Unzip `portfolio-site.zip` on your computer.
2. On your new repository's page, click the **uploading an existing file** link (or **Add file → Upload files**).
3. Open the unzipped `portfolio-site` folder, select **everything inside it** (not the folder itself), and drag it into the browser.
   * On a Mac, folders starting with a dot are hidden. Press **Cmd + Shift + .** in Finder to show them so `.gitignore` gets uploaded too. It's fine if you skip it.
4. Scroll down and click **Commit changes**.

Check that you can see `_config.yml`, `index.html`, `admin`, `_data` and the other files at the top level of the repository, not inside a `portfolio-site` folder.

## Step 3: Turn on GitHub Pages

1. In the repository, go to **Settings → Pages** (left sidebar).
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Under **Branch**, choose `main` and `/ (root)`, then click **Save**.
4. Wait 1 to 2 minutes and refresh. A box appears saying **"Your site is live at https://YOUR-USERNAME.github.io"**.

Open it. You'll see the site with one example piece.

## Step 4: Point the admin at your repository

1. In the repository, open the `admin` folder → `config.yml` → click the **pencil icon** (Edit).
2. Change this line:
   ```
   repo: YOUR-GITHUB-USERNAME/YOUR-GITHUB-USERNAME.github.io
   ```
   to your username, e.g. `repo: colinart/colinart.github.io`
3. Click **Commit changes**.

## Step 5: Create your admin "password" (a GitHub access token)

The admin page saves your changes into your GitHub repository. To log in, it uses a **personal access token**,
a special password from GitHub that only works for this one repository.

1. On GitHub, click your profile picture → **Settings** → **Developer settings** (bottom of the left sidebar)
   → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**.
2. **Token name:** `Portfolio admin`
3. **Expiration:** pick the longest option offered, or a date a year away. You'll make a new one when it expires.
4. **Repository access:** choose **Only select repositories** and pick `YOUR-USERNAME.github.io`.
5. **Permissions → Repository permissions → Contents:** set to **Read and write**.
   (GitHub adds "Metadata: Read-only" automatically. Leave everything else alone.)
6. Click **Generate token** and **copy it** (it starts with `github_pat_`). GitHub only shows it once.
   Save it in your password manager or Keychain.

**Keep this token private.** Anyone who has it can change your site. If you ever lose it or think someone saw it,
delete it on that same GitHub page and make a new one.

## Step 6: Log in to the admin

1. Go to `https://YOUR-USERNAME.github.io/admin/` (there's also a small **Admin** link at the bottom of every page).
2. Click **Sign In Using Access Token**, paste your token, and sign in.
   (Ignore "Sign In with GitHub", which needs extra server setup this site doesn't use.)
3. Your browser stays logged in, so you only paste the token once per browser.

### Using the admin

* **Artwork → New Piece:** enter a title, pick a category, upload a **Main Image**, then fill in the optional fields and click **Save**.
  * **3D models:** upload the `.glb` file in **3D Model** and, ideally, a screenshot as the **Main Image** (used as the preview).
  * **Architectural designs:** upload images, or a **PDF** with an image as its cover.
  * **Extra Images:** add detail shots or more views.
* **Settings → Profile & Contact:** the site title, your name, tagline, bio, photo, email and Formspree ID.
* **Delete the example piece** once you've added your own.

After you click Save, GitHub rebuilds the site. **Changes appear on the live site within about 1 to 2 minutes.**

## Step 7: Set up the contact form (free)

The Contact page always shows your email as a link. To also get a form that emails you messages:

1. Sign up at https://formspree.io (the free plan allows 50 messages a month).
2. Click **+ New Form**, name it "Portfolio", and enter the email where you want messages sent (colinhportfolio@gmail.com).
3. Formspree shows an endpoint like `https://formspree.io/f/xyzabcd`. Copy only the last part (`xyzabcd`).
4. In your admin go to **Settings → Profile & Contact**, paste it into **Formspree Form ID**, and save.
5. After 1 to 2 minutes, send yourself a test message from your Contact page. The first time, Formspree may
   ask you to confirm your email address.

---

## Tips

* **Image size:** resize photos to about 2500px on the longest side before uploading. Pages load faster and you stay well inside GitHub's limits.
* **3D models:** export as a single **.glb** (Blender: *File → Export → glTF 2.0*, format *glTF Binary*). Keep each file under about 25 MB.
* **Limits:** GitHub won't accept files over 100 MB, and Pages sites should stay under 1 GB in total. That's room for hundreds of resized images.
* **Your files are backed up:** everything (art and text) lives in your GitHub repository.

## Changing the look yourself

| I want to… | Edit this file (on GitHub, click it then the pencil icon) |
|---|---|
| Change colours or fonts | `assets/css/style.css`. The palette is at the top. |
| Change page layouts | `_layouts/default.html` (header/footer), `_layouts/gallery.html` (grid), `_layouts/artwork.html` (single piece) |
| Change the Contact page text | `contact.html` |
| Add or rename a category | `_data/categories.yml`, plus a matching file in `work/`, plus the options in `admin/config.yml` |

The site uses **Jekyll**, which GitHub Pages builds automatically. The pages are plain HTML with a few
`{{ }}` and `{% %}` tags that insert your content.

## Using a different repository name

If you'd rather name the repository something else (e.g. `portfolio`), your address becomes
`https://YOUR-USERNAME.github.io/portfolio/`. Then also:

* in `_config.yml` set `baseurl: "/portfolio"`
* in `admin/config.yml` set `repo: YOUR-USERNAME/portfolio`

## Your own domain (optional, later)

You can buy a domain (about $10 to $20 a year) and connect it under **Settings → Pages → Custom domain**. Hosting stays free.
