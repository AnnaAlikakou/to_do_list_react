import React from "react";

function Footer() {
    const footerDate = new Date().getFullYear();
    return (
        <footer>
            <p>Created by Anna Maria Alikakou</p>
            <p>©{footerDate}</p>
        </footer>
    );
}

export default Footer;