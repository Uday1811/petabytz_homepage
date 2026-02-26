<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);
?>

<?php
        // Use ipinfo.io API to get visitor's IP information (replace with your actual token)
        $ip = $_SERVER['REMOTE_ADDR'];
        $token = '880601f30852d7'; // Replace with your actual token
        
        // Fetch the location data from ipinfo.io with error handling
        $geo = @file_get_contents("https://ipinfo.io/{$ip}?token={$token}");
        
        // Check if the API call was successful
        if ($geo !== false) {
            $geo = json_decode($geo, true);
    
            // Ensure the 'country' key exists in the response
            if (isset($geo['country'])) {
                $country_code = $geo['country'];
    
                // Redirect based on country code
                if ($country_code == 'US') {
                    header("Location: /usa");
                    exit;
                } elseif ($country_code == 'CA') {
                    header("Location: /canada");
                    exit;
                } elseif ($country_code == 'IN') {
                    // Do nothing, stay on the main page for India
                } else {
                    // Redirect to default for other countries
                    header("Location: /usa");
                    exit;
                }
            } else {
                // If the 'country' key is missing, redirect to default
                header("Location: /usa");
                exit;
            }
        } else {
            // If API call fails, redirect to the default page
            header("Location: /usa");
            exit;
        }
?>
    
<?php
        // Use ipinfo.io API to get visitor's IP information (replace with your actual token)
        $ip = $_SERVER['REMOTE_ADDR'];
        $token = '880601f30852d7'; // Replace with your actual token
        
        // Fetch the location data from ipinfo.io with error handling
        $geo = @file_get_contents("https://ipinfo.io/{$ip}?token={$token}");
        
        // Check if the API call was successful
        if ($geo !== false) {
            $geo = json_decode($geo, true);
    
            // Ensure the 'country' key exists in the response
            if (isset($geo['country'])) {
                $country_code = $geo['country'];
    
                // Redirect based on country code
                if ($country_code == 'US') {
                    header("Location: /usa");
                    exit;
                } elseif ($country_code == 'CA') {
                    header("Location: /canada");
                    exit;
                } elseif ($country_code == 'IN') {
                    // Do nothing, stay on the main page for India
                } else {
                    // Redirect to default for other countries
                    header("Location: /usa");
                    exit;
                }
            } else {
                // If the 'country' key is missing, redirect to default
                header("Location: /usa");
                exit;
            }
        } else {
            // If API call fails, redirect to the default page
            header("Location: /usa");
            exit;
        }
?>

<?php
$n_page = 'home';
require_once('form_get.php');
include('includes/header.php');
$page = 'not_services';
?>
<style>

.bgc{
 box-shadow: inset 0 0 0 0 #31302B;
	-webkit-transition: all ease 0.8s;
	-moz-transition: all ease 0.8s;
	transition: all ease 0.8s;
}
.bgc:hover {
	/* background-color : #022f46;
	border : 3px solid #022f46;
	color:#fff; */
	 box-shadow: inset 300px 0 0 0 #022f46;
    color: #fff;
	
}
/*Using keyframes for shaking an image*/
@keyframes Shake {
    0% {
        transform: rotate(5deg);
    }
  
    25% {
        transform: rotate(-6deg);
    }
  
    50% {
        transform: rotate(5deg);
    }
  
    75% {
        transform: rotate(-6deg);
    }
  
    100% {
        transform: rotate(5deg);
    }
}

.sliding-content-container {
  position: relative;
  overflow: hidden;
  min-height: 260px;
}
.slide-content {
  position: relative;
  width: 100%;
}
.slide-item {
  position: absolute;
  width: 100%;
  opacity: 0;
  transform: translateX(100%);
  transition: all 0.8s cubic-bezier(.77,0,.18,1);
}
.slide-item.active {
  opacity: 1;
  transform: translateX(0);
  z-index: 2;
  position: relative;
}
.slide-item.slide-out {
  transform: translateX(-100%);
  opacity: 0;
  z-index: 1;
}

}
</style>
<!-- content begin -->
<div class="no-bottom no-top" id="content">
<div id="top"></div>
<section id="section-hero" aria-label="section" data-bgimage='url(/images/background/2.jpg) bottom' style=" background-size: 100% 50%;">
  <div class="container">
    <div class="row align-items-center" >
      <div class="col-md-6">
        <div class="sliding-content-container" style="min-height:260px;">
          <div class="slide-content" id="slideContent">
            <!-- Slide 1: PetaBytz -->
            <div class="slide-item active">
              <h1>PetaBytz Technologies</h1>
              <p class="lead">Elevate your business with PetaBytz Technologies, a leader in IT Cloud excellence and catalyst for digital transformation. Discover innovative solutions that reshape industries and drive growth.</p>
              <a class="btn-main" href="/about-us">Learn More</a>
            </div>
            <!-- Slide 2: Velixa AI -->
            <div class="slide-item">
              <h1>Velixa.AI</h1>
              <p class="lead">Velixa delivers AI-driven support on Microsoft Teams and Slack, to accelerate issue resolution for users and empower engineers to concentrate on high-impact tasks..</p>
              <a class="btn-main" href="/request-demo/">Request a Demo</a>
            </div>
          </div>
        </div>
        <div class="spacer-double"></div>
      </div>
      <div class="col-md-6 xs-hide mt20" >
        <img src="/images/new/digital-transformation new.png" class="lazy img-fluid anim-up-down" alt="PetaBytz Technologies India">
      </div>
    </div>
  </div>
</section>
<section class="no-top" style="margin: 0px 10px;">
	<div class="row g-custom-x force-text-center justify-content-center">
		<div class="col-md-2 col-sm-6 mb-sm-20 catg">
			<a href="/ai-solutions"><div class="de_count wow bgc" style="border: 3px solid #022f46;">
				<img src="/images/new/category/AI.png" alt="AI Solutions" width="60px"><br>
				AI Solutions
			</div></a>
		</div>
		<div class="col-md-2 col-sm-6 mb-sm-20 catg">
			<a href="/itsm-managed-services"><div class="de_count wow bgc" style="border: 3px solid #022f46;">
				<img src="/images/new/category/itsm l1 services.png" alt="itsm l1 services" width="60px"><br>
				ITSM Services
			</div></a>
		</div>
		<div class="col-md-2 col-sm-6 mb-sm-20 catg">
			<a href="/cloud-transformation"><div class="de_count wow bgc" style="border: 3px solid #022f46;">
				<img src="/images/new/category/cloud transformation.png" alt="cloud transformation" width="60px"><br>
				Cloud Transformation
			</div></a>
		</div>
		<div class="col-md-2 col-sm-6 mb-sm-20 catg">
			<a href="/digital-transformation"><div class="de_count wow bgc" style="border: 3px solid #022f46;">
				<img src="/images/new/category/digital transformation.png" alt="digital transformation" width="60px"><br>
				Digital Transformation
			</div></a>
		</div>
		<div class="col-md-2 col-sm-6 mb-sm-20 catg">
			<a href="/managed-services"><div class="de_count wow bgc" style="border: 3px solid #022f46;">
				<img src="/images/new/category/managed services.png" alt="managed services" width="60px"><br>
				Managed Services
			</div></a>
		</div>
		<div class="col-md-2 col-sm-6 mb-sm-20 catg">
			<a href="/business-consulting"><div class="de_count wow bgc" style="border: 3px solid #022f46;">
				<img src="/images/new/category/offshore development.png" alt="business consulting" width="60px"><br>
				Business Consulting
			</div></a>
		</div>
	</div>
</section>
<section class="no-top" style="">
	<div class="container">
		<div class="row align-items-center">
			<div class="col-lg-6 wow fadeInUp">
				<img class="img-fluid anim-up-down" src="/images/services/about.png" alt="about PetaBytz Technologies">
			</div>
			<div class="col-lg-6 wow fadeInUp" data-wow-delay=".3s">
				<div class="p-sm-30 pb-sm-0 mb-sm-0">
					<h2>World Class Optimised Business Solutions.</h2>
					<p>PetaBytz Technologies helps businesses to enhance scalability and availability with advanced technology and innovation.</p>
					<div class="row">
						<div class="col-md-6">
							<ul class="ul-style-2">
								<li><h6>Providing World-Class Technology</h6></li>
								<li><h6>Customer Centric Execution Model</h6></li>
								<li><h6>HR and Information security practices</h6></li>
							</ul>
						</div>
						<div class="col-md-6">
							<ul class="ul-style-2">
								<li><h6>Consulting led IT solutions</h6></li>
								<li><h6>"Customer First" culture</h6></li>
								<li><h6>Best in class software engineering</h6></li>
							</ul>
						</div>
					</div>
					<div class="spacer-half"></div>
					<a class="btn-main" href="/about-us">Learn More</a>
				</div>
			</div>
		</div>
	</div>
</section>


<section data-bgimage='url(/images/background/1.jpg) top'>
	<div class="container">
		<div class="row g-custom-x">
		<h2 class="text-center">Trending Services</h2>
		<div class="spacer-20"></div>
			<div class="col-lg-6 col-md-6 mb30 catg">
				<a href="/ai-solutions"><div class="d-card">
					<i class=""><img src="/images/new/services/natural-language-processing.png" alt="offshore development" width="50px"></i>
					<div class="text">
						<h4>AI Solutions</h4><span style="color:#000">At PetaBytz, we leverage Generative AI to help businesses create, automate, and engage more intelligently. Our tailored solutions—from content generation to conversational AI—drive efficiency, creativity, and personalized user experiences.</span>
					</div>
				</div></a>
			</div>
			<div class="col-lg-6 col-md-6 mb30 catg">
				<a href="/rwaas"><div class="d-card">
					<i class=""><img src="/images/new/category/rwaas white.png" alt="offshore development" width="40px"></i>
					<div class="text">
						<h4 class="">RWaaS</h4><span style="color:#000">PetaBytz's Remote Workforce as a Service (RWaaS) assists clients in adopting a secure remote workforce without acquiring any liabilities on resources.<br><br></span>
					</div>
				</div></a>
			</div>
		</div>	
		<div class="row g-custom-x">
			<div class="col-lg-6 col-md-6 mb30 catg">
				<a href="/l1-support-services"><div class="d-card">
					<i class="icon-refresh"></i>
					<div class="text">
						<h4>L1 Managed Support Services</h4><span style="color:#000">Experience Hassle-Free IT End User Support with PetaBytz L1 Support Managed Services. We provide IT expert Assistance at Your Fingertips, 24/7 proactive monitoring, and swift issue Resolution. Discover the Power of Proactive Support Today!</span>
					</div>
				</div></a>
			</div>
			<div class="col-lg-6 col-md-6 mb30 catg">
				<a href="/microsoft-365"><div class="d-card">
					<i class=""><img src="/images/new/category/m365 white.png" alt="offshore development" width="40px"></i>
					<div class="text">
						<h4>Microsoft 365</h4><span style="color:#000">Empower your team with PetaBytz's Microsoft 365 comprehensive productivity suite. Boost collaboration, streamline workflows, enhance productivity with our cutting-edge tools, and elevate your business.<br><br></span>
					</div>
				</div></a>
			</div>
			 	<div class="row g-custom-x">
			<div class="col-lg-6 col-md-6 mb30 catg">
				<a href="//velixa.ai\"><div class="d-card">
					<i class=""><img src="/images/new/white velixa.png" alt="offshore development" width="50px"></i>
					<div class="text">
						<h4>Velixa AI</h4><span style="color:#000">Velixa.ai is an AI service assistant that streamlines IT, HR, and support operations. It guides users in real time, works within tools like Teams and Slack, and automates ticketing in Jira and ServiceNow to boost efficiency and reduce manual workload.</span></span>
					</div>
				</div></a>
			</div>
		</div>
	</div>
</section>
 
<?php
include('includes/above-footer.php');
?>

<section id="section-faq">
	<div class="container">
	    <div class="col text-center">
				<h2>Blogs</h2>
			</div>
		<div class="row">
		    <div class="col-lg-4 col-md-6 wow fadeInUp">
		    <div style="box-shadow: 0px 0px 10px 0px rgb(0 0 0 / 50%);margin: 20px;padding:20px;border-radius:10px;">
		        <a href="https://petabytz.com/blogs/managed-it-support-for-secure-scalable-business-growth/">
		        <img src="https://petabytz.com/blogs/wp-content/uploads/2024/11/Empower-Your-Firm-with-Managed-IT-Support.jpg" width="100%" alt="ITSM-Managed-Services">
		        <p style="color:#fb8b00;margin:0px;">Date : Apr 23, 2025</p>
		        <h4 style="font-weight:500;">Managed IT Support for Secure, Scalable Business Growth</h4>
		        </a>
		    </div>
		    </div>
		    <div class="col-lg-4 col-md-6 wow fadeInUp">
		    <div style="box-shadow: 0px 0px 10px 0px rgb(0 0 0 / 50%);margin: 20px;padding:20px;border-radius:10px;">
		        <a href="https://petabytz.com/blogs/boost-microsoft-365-productivity-security-with-smart-management-by-petabytz/">
		        <img src="https://petabytz.com/blogs/wp-content/uploads/2025/05/Boost-Microsoft-365-Productivity-Security-with-Smart-Management-by-PetaBytz.jpg" width="100%" alt="Microsoft 365 services">
		        <p style="color:#fb8b00;margin:0px;">Date : May 07, 2025</p>
		        <h4 style="font-weight:500;">Boost M365 Productivity Security Smart Management by PetaBytz</h4>
		        </a>
		    </div>
		    </div>
		    <div class="col-lg-4 col-md-6 wow fadeInUp">
		    <div style="box-shadow: 0px 0px 10px 0px rgb(0 0 0 / 50%);margin: 20px;padding:20px;border-radius:10px;">
		        <a href="https://petabytz.com/blogs/overcome-cloud-migration-challenges-with-petabytz/">
		        <img src="https://petabytz.com/blogs/wp-content/uploads/2025/02/AI-Driven-Cloud-Cost-Optimization-Maximize-Savings-Efficiency.jpg" width="100%" alt="AZURE">
		        <p style="color:#fb8b00;margin:0px;">Date : May 09, 2025</p>
		        <h4 style="font-weight:500;">Overcome Cloud Migration Challenges with PetaBytz</h4>
		        </a>
		    </div>
		    </div>
		    
		    
		    
		</div>
    </div>
</section>
<section class="no-top" style="margin-top:40px;">
<div class="container">
    <h2 class="">Case Studies</h2>
	<div class="row align-items-center">
	    <div class="col-lg-4 wow ">
			<a href="/casestudy/petabytz-technologies-seamlessly-migrates-1000-emails-from-on-premise-exchange-to-m365-for-a-leading-financial-organization">
			    <div style="padding:15px;margin:10px;border: 3px solid #fb8b00;">
    			   <img src="/images/casestudy/Satin Success Story.jpg" alt="Satin Success Story PetaBytz Technologies" class="" style="width: 100%;">
    		   </div>
		   </a>
		</div>
		<div class="col-lg-4 wow ">
			<a href="/casestudy/a-data-driven-transformation-how-petaBytz-helped-streamline-processes-and-increase-sales-performance">
			    <div style="padding:15px;margin:10px;border: 3px solid #fb8b00;">
    			   <img src="/images/casestudy/salesforce.png" alt="salesforce" class="" style="width: 100%;">
    		   </div>
		   </a>
		</div>
		<div class="col-lg-4 wow ">
			<a href="/casestudy/driving-digital-transformation:-how-petaBytz-helped-unify-systems-and-revolutionize-customer-experience">
			    <div style="padding:15px;margin:10px;border: 3px solid #fb8b00;">
    			   <img src="/images/casestudy/driving digital.png" alt="salesforce" class="" style="width: 100%;">
    		   </div>
		   </a>
		</div>
	 <!--   <div class="col-lg-4 wow ">-->
		<!--	<a href="/casestudy/data-powered-transformation-petaBytz-helps-harness-analytics-for-profitable-growth-in-hospitality">-->
		<!--	    <div style="padding:15px;margin:10px;border: 3px solid #fb8b00;">-->
  <!--  			   <img src="/images/casestudy/data-powered.png" alt="salesforce" class="" style="width: 100%;">-->
  <!--  		   </div>-->
		<!--   </a>-->
		<!--</div>-->
		
	</div>
	
</div>
</section> 
</section>
<section class="no-top" style="margin-top:40px;">
<div class="container">
    <h2 class="">Use Cases</h2>
	<div class="row align-items-center">
	    <div class="col-lg-4 wow ">
			<a href="/usecases/Autonomous Demand Forecasting & Replenishment">
			    <div style="padding:15px;margin:10px;border: 3px solid #fb8b00;">
    			   <img src="/images/UseCases/Autonomous Demand Forecasting & Replenishment.png" alt="Autonomous Demand Forecasting and Replenishment" class="" style="width: 100%;">
    		   </div>
		   </a>
		</div>
		<div class="col-lg-4 wow ">
			<a href="/usecases/Dynamic Pricing & Promotion Engine">
			    <div style="padding:15px;margin:10px;border: 3px solid #fb8b00;">
    			   <img src="/images/UseCases/Dynamic Pricing & Promotion Engine.png" alt="salesforce" class="" style="width: 100%;">
    		   </div>
		   </a>
		</div>
		<div class="col-lg-4 wow ">
			<a href="/usecases/Smart Shelf Monitoring & Compliance">
			    <div style="padding:15px;margin:10px;border: 3px solid #fb8b00;">
    			   <img src="/images/UseCases/Smart Shelf Monitoring & Compliance.png" alt="salesforce" class="" style="width: 100%;">
    		   </div>
		   </a>
		</div>
	 <!--   <div class="col-lg-4 wow ">-->
		<!--	<a href="/casestudy/data-powered-transformation-petaBytz-helps-harness-analytics-for-profitable-growth-in-hospitality">-->
		<!--	    <div style="padding:15px;margin:10px;border: 3px solid #fb8b00;">-->
  <!--  			   <img src="/images/casestudy/data-powered.png" alt="salesforce" class="" style="width: 100%;">-->
  <!--  		   </div>-->
		<!--   </a>-->
		<!--</div>-->
		
	</div>
	
</div>
</section> 

<?php
include('includes/footer.php');
?>

    <!-- COOKIES PLUGIN  -->
    <script>
      $(document).ready(function() {
        $.cookit({
          messageColor: '#fff',
          linkColor: '#38b1ed',
          buttonColor: '#38b1ed',
          messageText: "This website uses <b>cookies</b> to ensure you get the best experience on our website.",
          linkText: "Learn more",
          linkUrl: "index.html",
          buttonText: "I accept",
        });
      });
    </script>

<script>
document.addEventListener('DOMContentLoaded', function() {
  const slideItems = document.querySelectorAll('.slide-item');
  let currentIndex = 0;

  function updateSlide() {
    slideItems[currentIndex].classList.remove('active');
    slideItems[currentIndex].classList.add('slide-out');
    currentIndex = (currentIndex + 1) % slideItems.length;
    setTimeout(() => {
      slideItems.forEach((item, idx) => {
        if(idx !== currentIndex) item.classList.remove('slide-out');
      });
      slideItems[currentIndex].classList.add('active');
    }, 800);
  }

  setInterval(updateSlide, 3000);
});
</script>

</body>

</html>