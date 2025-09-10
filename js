<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <title>Javascript</title>
        <link rel="stylesheet" href="style.css">
    </head>
    <body>
        <nav>
            <a href="#section1">section 1</a>
            <a href="#section2">section 2</a>
        </nav>
        <section id="section1">
            <h2>section 1</h2>
            <button id="toggleButton">Toggle Content</button>
            <div id="content" style="display:none;">Hidden Content</div>
        </section>
        <section id="section2">
            <h2>Contact Form</h2>
            <form id="contactform">
                <input type="text"id="name" placeholder="Name" required>
                <input type="email" id="email" placeholder="Email" required>
                <button type= "submit">Submit">Submit</button>
            </form>
        </section>
        <script src="sript.js"></script>
    </body>
    </html>