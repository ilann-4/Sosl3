<template>
<footer class="bg-green-800 text-white px-8 py-10 mt-10">
 <div class="flex flex-wrap justify-between gap-8">
    <!--this is about footer-->

    <div>
<h3 class="text-yellow-300 font-bold text-lg mb-3">TEMBERA U RWANDA</h3>
<p class="text-sm text-green-200"> Discover the beauty of the land of a thousand hills</p>
    </div>

<!--quick links-->
<div>
    <h3 class="text-yellow-300 font-bold text-lg mb-3">QUICK LINKS</h3>
    <ul class="space-y-2 text-sm">
        <li><RouterLink to="/" class="hover:text-yellow-300">Home</RouterLink></li>
        <li><RouterLink to="/about" class="hover:text-yellow-300">About</RouterLink></li>
       <li><RouterLink to="/services" class="hover:text-yellow-300">Services</RouterLink></li>
       <li><RouterLink to="/contact" class="hover:text-yellow-300">Contacts</RouterLink></li>

    </ul>
</div>
<!-- Destinations-->

<div>
    <h3 class="text-yellow-300 font-bold text-lg mb-3">Destinations</h3>
    <ul class="space-y-2 text-sm">
        <li><RouterLink to="/Kigalicity" class="hover:text-yellow-300">Kigali City</RouterLink></li>
        <li><RouterLink to="/Northernregion" class="hover:text-yellow-300">Northern</RouterLink></li>
       <li><RouterLink to="/Westernregion" class="hover:text-yellow-300">Western</RouterLink></li>
       <li><RouterLink to="/Southernregion" class="hover:text-yellow-300">Southern</RouterLink></li>
      <li><RouterLink to="/Easternregion" class="hover:text-yellow-300">Eastern</RouterLink></li>

    </ul>
</div>

<!--contact info-->
<div>
    <h3 class="text-yellow-300 font-bold text-lg mb-3">Contact info</h3>
    <ul class="space-y-2 text-green-300">
    <li>mugishailan30@gmail.com</li>
    <li>0795017807</li>
    <li>Kagugu-Kigali</li>
    </ul>
</div>
</div> 

<!--place for copyright-->

<div class="border-t border-green-600 mt-8 pt-4 text-sm text-green">
<p class="text-center"> ©️IMENA MUGISHA Ilan 2026 TEMBERA U RWANDA .All rights reserved</p>~


</div>
</footer>
</template>