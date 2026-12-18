var Nav=document.getElementById("navLinks");
Nav.className="navbar" ;
Nav.innerHTML=`
    <div class="logo">
            <img src="junaidtech-logo-01-19643-101025034730_w_1600_h_550.avif" width="100" height="30" alt="">
        </div>
    
        <div  class="links">
    <a href="home.html">Home</a>                           
    <a href="products.html">Products</a>
    <a href="Flash Deals.html">Flash Deals</a>
    <a href="Fresh Picks.html">Fresh Picks</a>
    <a href="New Arrivals.html">New Arrivals</a>
    <a href="Blog.html">Blog</a>
        </div>
    `;

  
var menuBTn=document.getElementById("menuBtn");
Nav.className="navbar i";
menuBTn.innerHTML=`
<i class="fa-solid fa-bars"></i>
`;

var footer=document.getElementById("webFooter");
footer.className="footer";
footer.innerHTML=`
   <div class="fchild1">
        <img src="junaidtech-logo-01-19643-101025034730_w_1600_h_550.avif" alt="">
        <p>Lower Ground Meezan Bank, Jinnah Garden Phase 1, Main Naval anchorage Rd, Islamabad</p>
        <p>03202020267</p>
        <p>support@junaidtech.pk</p>
    </div>
    <div class="fchild2">
        <h3>Account</h3>
        <ul>
            <li>Sign Up</li>
            <li>My Account</li>
            <li>Shopping Cart</li>
            <li>Order History</li>
        </ul>
    </div>
    <div class="fchild3">
        <h3>Corporate</h3>
        <ul>
            <li>About Us </li>
            <li>Policies</li>
            <li>Contact</li>
            <li>Order History</li>
            <li>Frequently Answered Questions</li>
        </ul>
    </div>
    <div class="fchild4">
        <h3>Newsletter Subscription</h3>
        <input type="text" placeholder="Email Adress">
            <input type="Submit">
        `;

        var input=document.getElementById("inputField");
        input.className="fchild4 input";
        
        input.innerHTML=`
            <input type="text" placeholder="Email Adress">
            <input type="Submit">
            `;