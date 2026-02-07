var weather= prompt(`
    select a weather:
    summer
    winter
    autumn
    spring
    windy
    `).toLowerCase();
    if(weather === "summer"){
        document.writeln(` 
  <!-- background image-->
<div class="d-flex justify-content-center align-items-center vh-100" 
     style="background-image: url(https://cdn.pixabay.com/animation/2023/02/27/11/27/11-27-59-421_512.gif);background-size: cover; background-position: center; background-repeat: no-repeat;">
<!-- card  -->
<div class="card cards" style="width: 18rem; box-shadow: 4px 4px 4px 4px rgb(0, 0, 0);">
  <img src="https://img.freepik.com/free-vector/flat-summer-heat-illustration-with-man-sweating-sun_23-2149433187.jpg?semt=ais_hybrid&w=740&q=80" class="card-img-top" alt="summer-image">
  <div class="card-body text-center">
    <h5 class="card-title">🔥Scorching Summer</h5>
    <p class="card-text">Stay cool and beat the heat! Grab your shades, sip something icy, and enjoy the sun safely.</p>
    <a href="#" class="btn btn-warning">Cool Down❄️</a>
  </div>
</div>
</div>
    `)
    }else if(weather === "winter"){
        document.writeln(`
            <!-- background image-->
<div class="d-flex justify-content-center align-items-center vh-100" 
     style="background-image: url(https://i.pinimg.com/originals/e4/a6/b9/e4a6b92746b595562938d01b6a5e4445.gif);background-size: cover; background-position: center; background-repeat: no-repeat;">
<!-- card  -->
<div class="card cards" style="width: 18rem; box-shadow: 4px 4px 4px 4px rgb(0, 0, 0);">
  <img src="https://media.istockphoto.com/id/496728462/vector/kids-playing-outdoors-in-winter.jpg?s=612x612&w=0&k=20&c=U6WS4rf6JgMK3Y8vhyS98smsVrGRIFaNSiJyx1CyNtw=" class="card-img-top" alt="winter-image">
  <div class="card-body text-center">
    <h5 class="card-title">❄️Winter Vibes</h5>
    <p class="card-text">Catch the chilly breeze, sip something warm, and enjoy the magic of frosty days.</p>
    <a href="#" class="btn btn-warning">Stay Warm☕</a>
  </div>
</div>
</div>
    `)
    }else if(weather === "autumn"){
        document.writeln(`
            <!-- background image-->
<div class="d-flex justify-content-center align-items-center vh-100" 
     style="background-image: url(https://media.tenor.com/mB4b-H1i6nEAAAAM/autumn-leaves.gif);background-size: cover; background-position: center; background-repeat: no-repeat;">
<!-- card  -->
<div class="card cards" style="width: 18rem; box-shadow: 4px 4px 4px 4px rgb(0, 0, 0);">
  <img src="https://assets.iflscience.com/assets/articleNo/76058/aImg/79028/autumn-o.webp" class="card-img-top" alt="autumn-image">
  <div class="card-body text-center">
    <h5 class="card-title">🍂Autumn Vibes</h5>
    <p class="card-text">Feel the crisp air, watch the leaves fall, and enjoy the golden colors of the season.</p>
    <a href="#" class="btn btn-warning">Enjoy the Fall🍁</a>
  </div>
</div>
</div>
    `)
    }else if(weather === "spring"){
        document.writeln(`
            <!-- background image-->
<div class="d-flex justify-content-center align-items-center vh-100" 
     style="background-image: url(https://blog.aweber.com/wp-content/uploads/2023/03/2023-spring-gifs-spring-1_600x161.gif);background-size: cover; background-position: center; background-repeat: no-repeat;">
<!-- card  -->
<div class="card cards" style="width: 18rem; box-shadow: 4px 4px 4px 4px rgb(0, 0, 0);">
  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbRJedP5KT-A_HycHevnLXGlkkYfkMIoTaoQ&s" class="card-img-top " alt="spring-image">
  <div class="card-body text-center">
    <h5 class="card-title">🌷Spring Vibes</h5>
    <p class="card-text">Blooming flowers, sunny skies, and fresh beginnings – feel the joy of spring everywhere!</p>
    <a href="#" class="btn btn-warning">Feel the Bloom🌸</a>
  </div>
</div>
</div>
    `)
    }else if(weather === "windy"){
        document.writeln(`
            <!-- background image-->
<div class="d-flex justify-content-center align-items-center vh-100" 
     style="background-image: url(https://i.pinimg.com/originals/7c/84/11/7c841193c2aa80ddcb1a49fbf9a77b59.gif);background-size: cover; background-position: center; background-repeat: no-repeat;">
<!-- card  -->
<div class="card cards" style="width: 18rem; box-shadow: 4px 4px 4px 4px rgb(0, 0, 0);">
  <img src="https://static.vecteezy.com/system/resources/thumbnails/035/993/952/small_2x/man-handling-an-umbrella-on-a-windy-day-vector.jpg" class="card-img-top " alt="windy-image">
  <div class="card-body text-center">
    <h5 class="card-title">🌀Windy Adventure</h5>
    <p class="card-text">Hold onto your hats! The wind is dancing through the trees and the air is alive. It’s a wild, energetic day—perfect for flying a kite!</p>
    <a href="#" class="btn btn-warning">Catch the Breeze🌀</a>
  </div>
</div>
</div>
    `)
    }