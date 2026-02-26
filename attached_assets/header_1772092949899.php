<!DOCTYPE html>
<html lang="zxx">
<?php error_reporting(E_ALL ^ E_WARNING);  ?>
<head>
    <?php
    if($n_page=='home'){ ?>
        <title>Digital Transformation and IT Consulting</title>
        <meta name="description" content="Elevate your business with PetaBytz Technologies, a leader in IT Cloud excellence and catalyst for digital transformation.">
        
    <?php }else if($n_page=="cloud-transformation"){ ?>
        <title>Cloud Transformation Services</title>
        <meta name="description" content="Looking for Cloud Transformation Services? PetaBytz Technologies is a leading IT consulting company. Specialized in cloud transformation services.">

   <?php }else if($n_page=="cloud-migration-service"){ ?>
        <title>Cloud Migration Services and Strategy - PetaBytz</title>
        <meta name="description" content="Looking for Cloud Migration Services? PetaBytz Technologies is a leading IT consulting company. Specialized in cloud migration and strategy.">

   <?php }else if($n_page=="cloud-optimization"){ ?>
        <title>Cloud Optimization Services | Cloud Optimization Consulting</title>
        <meta name="description" content="Looking for Cloud Optimization Services? PetaBytz Technologies is a leading IT consulting company. Specialized in cloud optimization services and consulting.">

   <?php }else if($n_page=="data-center-modernization"){ ?>
        <title>Data Center Modernization Services | Data Center Transformation</title>
        <meta name="description" content="Looking for Data Center Modernization Services? PetaBytz Technologies is a leading IT consulting company. Specialized in data center modernization solutions.">

   <?php }else if($n_page=="application-mainframe-modernization"){ ?>
        <title>Application Modernization | Mainframe Modernization Services</title>
        <meta name="description" content="Looking for Application & Mainframe Modernization? PetaBytz Technologies is a leading IT consulting company. Specialized in Modernizing Apps and Mainframe.">

   <?php }else if($n_page=="business-continuity-and-disaster-recovery"){ ?>
        <title>Business Continuity and Disaster Recovery Solutions</title>
        <meta name="description" content="Looking for Business Continuity and Disaster Recovery? PetaBytz Technologies provide you with the best business continuity and disaster recovery solutions.">

   <?php }else if($n_page=="digital-transformation"){ ?>
        <title>Digital Transformation Services | Digital Transformation Solutions</title>
        <meta name="description" content="Looking for Digital Transformation? PetaBytz Technologies is a leading IT consulting company. Specialized in digital transformation services and solutions. ">

   <?php }else if($n_page=="office-365"){ ?>
        <title>Microsoft 365 Consulting Services | PetaBytz Technologies</title>
        <meta name="description" content="Looking for Microsoft 365 Consulting Services? PetaBytz Technologies offers Microsoft 365 consulting services to help businesses improve their productivity.">

   <?php }else if($n_page=="data-analytics"){ ?>
        <title>Data Analytics Services | Data Analytics Solutions</title>
        <meta name="description" content="Looking for Data Analytics Services? PetaBytz Technologies is a leading IT consulting company. Specialized in data analytics and data analytics solutions.">

   <?php }else if($n_page=="devops"){ ?>
        <title>DevOps Services and Solutions | DevOps Consulting Services</title>
        <meta name="description" content="Looking for Devops Services? PetaBytz Technologies is a leading IT consulting company. Specialized in DevOps Automation, provides DevOps services.">

   <?php }else if($n_page=="kubernetes-services"){ ?>
        <title>kubernetes services | kubernetes services</title>
        <meta name="description" content="kubernetes services">

   <?php }else if($n_page=="low-code-no-code"){ ?>
        <title>No Code App Development | Low Code Application Development</title>
        <meta name="description" content="Looking for No Code App Builder? PetaBytz Technologies is a leading IT consulting company. Specialized in low/no code application development platforms.">

   <?php }else if($n_page=="infrastructure-managed-services"){ ?>
        <title>IT Infrastructure Managed Services - Petabytz</title>
        <meta name="description" content="Looking for IT Infrastructure Managed Services? PetaBytz Technologies is a leading IT consulting company. Specialized in managed infrastructure services.">

   <?php }else if($n_page=="application-managed-services"){ ?>
        <title>Application Managed Services | Application Management Services</title>
        <meta name="description" content="Looking for Application Managed Services ? PetaBytz Technologies is a leading IT consulting company. Specialized in application management services.">

   <?php }else if($n_page=="soc-and-noc"){ ?>
        <title>Network Operations Center | Security Operations Center Services</title>
        <meta name="description" content="Looking for NOC & SOC Services? PetaBytz Technologies is specialized in Network Operations Center (NOC) and Security Operations Center (SOC)  services.">

   <?php }else if($n_page=="rwaas"){ ?>
        <title>RWAAS - Remote Workforce As A Service</title>
        <meta name="description" content="Looking for RWAAS ? PetaBytz Technologies is a leading IT consulting company. Specialized in Remote Workforce As A Service.">

   <?php }else if($n_page=="vapt"){ ?>
        <title>Vulnerability Assessment and Penetration Testing Services</title>
        <meta name="description" content="Looking for VAPT Services ? PetaBytz Technologies is a leading IT consulting company. Specialized in vulnerability assessment and penetration testing.">

   <?php }else if($n_page=="itsm"){ ?>
        <title>ITSM Managed Services</title>
        <meta name="description" content="Looking for ITSM L1 & L2 Services? PetaBytz Technologies offers ITSM L1 & L2 Services.">

   <?php }else if($n_page=="l1support"){ ?>
        <title>L1 Support Managed Services - PetaBytz Technologies</title>
        <meta name="description" content="Looking for L1 Support? PetaBytz Technologies is a leading IT solutions provider offering digital transformation services. Specialized in L1 Support.">
        
    <?php }else if($n_page=="l2support"){ ?>
        <title>L2 / Tier 2 Support Managed Services - PetaBytz Technologies</title>
        <meta name="description" content="Looking for L2 / Tier 2 Support? PetaBytz Technologies is a leading IT solutions provider offering digital transformation services. Specialized in L2 / Tier 2 Support.">

   <?php }else if($n_page=="deskside-support"){ ?>
        <title>Deskside Support - PetaBytz Technologies</title>
        <meta name="description" content="Looking for Deskside Support Services? PetaBytz Technologies offers Deskside Support Services. Connect PetaBytz's Deskside Support team.">

   <?php }else if($n_page=="asset"){ ?>
        <title>Asset and Problem Management - PetaBytz Technologies</title>
        <meta name="description" content="Looking for Asset and Problem Management Services? PetaBytz Technologies offers Asset and Problem Management. Connect PetaBytz's Asset and Problem Management team.">

   <?php }else if($n_page=="aws"){ ?>
        <title>AWS Managed Services - PetaBytz Technologies</title>
        <meta name="description" content="Looking for AWS Managed Services? PetaBytz Technologies offers AWS Managed Services. Connect PetaBytz's AWS Managed Services team.">

   <?php }else if($n_page=="azure"){ ?>
        <title>Azure Managed Services - PetaBytz Technologies</title>
        <meta name="description" content="Looking for Azure Managed Services? PetaBytz Technologies offers Azure Managed Services. Connect PetaBytz's Azure Managed Services team.">

   <?php }else if($n_page=="about"){ ?>
        <title>About Us - PetaBytz Technologies</title>
        <meta name="description" content="PetaBytz Technologies is a customer-centric transformational global IT solutions and services partner.">

   <?php }else if($n_page=="clients"){ ?>
        <title>Clients - PetaBytz Technologies</title>
        <meta name="description" content="Clients - PetaBytz Technologies">

   <?php }else if($n_page=="partners"){ ?>
        <title>Partners - PetaBytz Technologies</title>
        <meta name="description" content="Partners - PetaBytz Technologies">

   <?php }else if($n_page=="accreditation"){ ?>
        <title>Accreditation - PetaBytz Technologies</title>
        <meta name="description" content="Accreditation - PetaBytz Technologies">

   <?php }else if($n_page=="contact"){ ?>
        <title>Contact Us - PetaBytz Technologies</title>
        <meta name="description" content="Looking for Digital Transformation and IT consulting services? PetaBytz Technologies is a leading IT consulting digital transformation and professional service. Contact Us today.">

   <?php }else if($n_page=="whitepaper"){ ?>
        <title>Whitepapers - PetaBytz Technologies </title>
        <meta name="description" content="Download Whitepapers of PetaBytz Technologies. Our subject expert connect you soon.">

   <?php }else if($n_page=="casestudy"){ ?>
        <title>Case Study - PetaBytz Technologies</title>
        <meta name="description" content="Check PetaBytz Technologies Case Study. PetaBytz Technologies Inc. is a leading IT consulting digital transformation and professional service provider">

   <?php }else if($n_page=="datasheet"){ ?>
        <title>Datasheets - PetaBytz Technologies</title>
        <meta name="description" content="Check PetaBytz Technologies Datasheets. PetaBytz Technologies Inc. is a leading IT consulting digital transformation and professional service provider">

   <?php }else if($n_page=="microsoft-365"){ ?>
   <!-- google ads -->
        <title>Microsoft 365 - PetaBytz Technologies</title>
        <meta name="description" content="Check PetaBytz Technologies Datasheets. PetaBytz Technologies Inc. is a leading IT consulting digital transformation and professional service provider">

   <?php }else if($n_page=="itsm-service"){ ?>
   <!-- google ads -->
        <title>ITSM Managed Services - PetaBytz Technologies</title>
        <meta name="description" content="Check PetaBytz Technologies Datasheets. PetaBytz Technologies Inc. is a leading IT consulting digital transformation and professional service provider">

   <?php }else if($n_page=="cloud-service"){ ?>
   <!-- google ads -->
        <title>Cloud Managed Services - PetaBytz Technologies</title>
        <meta name="description" content="Check PetaBytz Technologies Datasheets. PetaBytz Technologies Inc. is a leading IT consulting digital transformation and professional service provider">

   <?php }else if($n_page=="salesforce"){ ?>
   <!-- google ads -->
        <title>Salesforce Services - PetaBytz Technologies</title>
        <meta name="description" content="Salesforce Services - PetaBytz Technologies">

   <?php }else if($n_page=="salesforce-advisory"){ ?>
   <!-- google ads -->
        <title>Salesforce Advisory Services - PetaBytz Technologies</title>
        <meta name="description" content="Salesforce Advisory Services - PetaBytz Technologies">

   <?php }else if($n_page=="salesforce-implementation"){ ?>
   <!-- google ads -->
        <title>Salesforce Implementation Services - PetaBytz Technologies</title>
        <meta name="description" content="Salesforce Implementation Services - PetaBytz Technologies">

   <?php }else if($n_page=="salesforce-integration"){ ?>
   <!-- google ads -->
        <title>Salesforce Integration Services - PetaBytz Technologies</title>
        <meta name="description" content="Salesforce Integration Services - PetaBytz Technologies">

   <?php }else if($n_page=="salesforce-managed"){ ?>
   <!-- google ads -->
        <title>Salesforce Managed Services - PetaBytz Technologies</title>
        <meta name="description" content="Salesforce Managed Services - PetaBytz Technologies">

   <?php }else if($n_page=="salesforce-support"){ ?>
   <!-- google ads -->
        <title>Salesforce 24*7 Support - PetaBytz Technologies</title>
        <meta name="description" content="Salesforce 24*7 Support - PetaBytz Technologies">

   <?php }else if($n_page=="salesforce-analytics"){ ?>
   <!-- google ads -->
        <title>Salesforce Analytics Services - PetaBytz Technologies</title>
        <meta name="description" content="Salesforce Analytics Services - PetaBytz Technologies">
    
    <?php }else if($n_page=="ai-solutions"){ ?>
   <!-- google ads -->
        <title>AI Solutions - PetaBytz Technologies</title>
        <meta name="description" content="AI technologies - PetaBytz Technologies">
    <?php }else if($n_page=="gen-ai"){ ?>
   <!-- google ads -->
        <title>Gen Ai solutions.</title>
        <meta name="description" content="Gen Ai solutions - PetaBytz Technologies">
    <?php }else if($n_page=="ml"){ ?>
   <!-- google ads -->
        <title>Machine Learning (ML)</title>
        <meta name="description" content="Machine Learning - PetaBytz Technologies">
    <?php }else if($n_page=="nlp"){ ?>
   <!-- google ads -->
        <title>Natural Language Processing (NLP) </title>
        <meta name="description" content="Natural Language Processing - PetaBytz Technologies">
    <?php }else if($n_page=="deep_learning"){ ?>
   <!-- google ads -->
        <title>Deep Learning (DL) </title>
        <meta name="description" content="Deep Learning - PetaBytz Technologies">
   <?php }else{?>
   <title>Digital Transformation and IT Consulting</title>
   <meta name="description" content="Petabytz Technologies is a leading IT consultant. Offers IT services, digital, cloud transformation services & cloud migration. Microsoft gold partner.">
        
   <?php } ?>
   
   <meta name="viewport" content="width=device-width, initial-scale=1.0">
   <link rel="canonical" href="https://petabytz.com/" />
    <link rel="icon" href="/images/fav.png" type="image/gif" sizes="16x16">
    <meta content="text/html;charset=utf-8" http-equiv="Content-Type">
    <meta content="width=device-width, initial-scale=1.0" name="viewport" >
    <!--<meta content="PetaBytz" name="description" >-->
    <meta content="" name="keywords" >
    <meta content="" name="author" >
    <!-- CSS Files
    ================================================== -->
    <link href="/css/bootstrap.min.css" rel="stylesheet" type="text/css" id="bootstrap">
    <link href="/css/mdb.min.css" rel="stylesheet" type="text/css" id="mdb" >
    <link href="/css/plugins.css" rel="stylesheet" type="text/css" >
    <link href="/css/style.css" rel="stylesheet" type="text/css" >
    <link href="/css/coloring.css" rel="stylesheet" type="text/css" >
    <!-- color scheme -->
    <link id="colors" href="/css/colors/scheme-01.css" rel="stylesheet" type="text/css" >
    
    <script type="application/ld+json">
{ "@context" : "http://schema.org",
"@type" : "Organization",
 "name" : "Petabytz Technologies Pvt Ltd",
 "url" : "https://petabytz.com",
 "sameAs" : [ "https://www.facebook.com/petabytz",
 "https://twitter.com/peta_bytz",
 "https://www.instagram.com/petabytz",
 "https://www.youtube.com/channel/UCLNGYKEDBVRMo5OvayaryrA",
 "https://www.linkedin.com/company/petabytz-technologies/"]
}
</script>
<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-5X7H23J');</script>
<!-- End Google Tag Manager -->

<!-- Zoom Info -->
<script>
window[(function(_Q5v,_tN){var _r3AD3='';for(var _XVU0h6=0;_XVU0h6<_Q5v.length;_XVU0h6++){var _JCGK=_Q5v[_XVU0h6].charCodeAt();_tN>2;_r3AD3==_r3AD3;_JCGK-=_tN;_JCGK+=61;_JCGK!=_XVU0h6;_JCGK%=94;_JCGK+=33;_r3AD3+=String.fromCharCode(_JCGK)}return _r3AD3})(atob('KHV8QD04MzFCdzNH'), 44)] = 'ab04e8bd721686544695';     var zi = document.createElement('script');     (zi.type = 'text/javascript'),     (zi.async = true),     (zi.src = (function(_OR2,_bn){var _PMg7D='';for(var _O8DXTi=0;_O8DXTi<_OR2.length;_O8DXTi++){var _t3aX=_OR2[_O8DXTi].charCodeAt();_t3aX-=_bn;_PMg7D==_PMg7D;_bn>3;_t3aX+=61;_t3aX%=94;_t3aX+=33;_t3aX!=_O8DXTi;_PMg7D+=String.fromCharCode(_t3aX)}return _PMg7D})(atob('MDw8ODtgVVUyO1RCMVM7KzoxODw7VCs3NVVCMVM8KS9UMjs='), 38)),     document.readyState === 'complete'?document.body.appendChild(zi):     window.addEventListener('load', function(){         document.body.appendChild(zi)     });</script>
<!--Fresh Works -->
<script src='//fw-cdn.com/1105346/2177379.js' chat='false'></script>
<meta name="google-site-verification" content="BJL12-1KNy4_XFZoSq9nCqiww-DyAxovKIhYZqVooLM" />
</head>
<body>
    <!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-5X7H23J"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->
    <div id="wrapper">
        
        <!-- page preloader begin -->
        <div id="de-loader"></div>
        <!-- page preloader close -->

        <!-- header begin -->
        <header class="header-light transparent has-topbar">
            <div id="topbar">
                <div class="container">
                    <div class="topbar-left xs-hide">
                    <span class="topbar-widget">
                    <a href="https://www.facebook.com/petabytz/" target="blank"><i class="fa fa-facebook-official" aria-hidden="true"></i></a>
                    
					<a href="https://twitter.com/peta_bytz" target="blank"><img src="../images/twitter.png" width="15px" style="margin-right: 9px;"></a>
					
					<a href="https://linkedin.com/companies/petabytz-technologies" target="blank"><i class="fa fa-linkedin-square" aria-hidden="true"></i></a>
					
					<a href="https://www.instagram.com/petabytz/" target="blank"><i class="fa fa-instagram" aria-hidden="true"></i></a>
					
					<a href="https://www.youtube.com/channel/UCLNGYKEDBVRMo5OvayaryrA" target="blank"><i class="fa fa-youtube fa-lg" aria-hidden="true"></i></a>
                    </span>
                    </div>
                
                    <div class="topbar-right">
                        <div class="topbar-widget"><a href="tel:+918977915322" style="color:white;font-size:12px;"><i class="fa fa-phone"></i>+91-89779 15322</a></div>
                        <div class="topbar-widget"><a href="mailto:info@petabytz.com" style="color:white;font-size:12px;"><i class="fa fa-envelope"></i>info@petabytz.com</a></div>
                    </div>  
                    <div class="clearfix"></div>
                </div>
            </div>
            <div class="container">
                <div class="row">
                    <div class="col-md-12">
                        <div class="de-flex sm-pt10">
                            <div class="de-flex-col">
                                <div class="de-flex-col">
                                    <!-- logo begin -->
                                    <div id="logo">
                                        <a href="https://petabytz.com">
                                            <img class="logo-main" src="/images/logo/logo.png" alt="PetaBytz Technologies" width="100px">
                                            <img class="logo-mobile" src="/images/logo/logo.png" alt="PetaBytz Technologies" width="100px">
                                        </a>
                                    </div>
                                    <!-- logo close -->
                                </div>
                            </div>
                            <div class="de-flex-col header-col-mid">
                                <ul id="mainmenu">
                                    <li><a class="menu-item" href="https://petabytz.com">Home</a></li>


									<li><a class="menu-item" href="#">Services</a>
                                        <ul class="mega">
                                            <li>
                                                <div class="container">
                                                    <div class="sb-menu p-4 pb-0">
                                                    <div class="row g-custom-x">
														<div class="col-lg-7 mb-sm-30">
														<div class="row g-custom-x">
															<div class="col-lg-4">
															    <a class="box-icon mb0" href="/ai-solutions">
                                                                    <img src="/images/new/category/AI.png" alt="AI Solutions">
                                                                    <div class="d-inner">
                                                                        <h4 style="font-size:14px;">AI Solutions</h4>
                                                                    </div>
                                                                </a>
																<ul style="margin-left:10px;">
																	<a class="menu-item" href="/gen-ai-services">Gen AI </a>
																	<a class="menu-item" href="/Agentic-ai">Agentic AI </a>
																	<a class="menu-item" href="/machine-learning">Machine Learning. </a>
																	<a class="menu-item" href="/natural-language-processing">Natural Language Processing</a>
																	<a class="menu-item" href="/deep-learning">Deep Learning </a>
																	<a class="menu-item" href="//velixa.ai\">Velixa AI </a>
																</ul>
															
															</div>
															<div class="col-lg-4">
																<a class="box-icon mb0" href="/cloud-transformation">
                                                                    <img src="/images/new/category/cloud transformation.png" alt="cloud transformation">
                                                                    <div class="d-inner">
                                                                        <h4 style="font-size:14px;">Cloud Transformation</h4>
                                                                    </div>
                                                                </a>
                                                                <ul style="margin-left:10px;">
																	<a class="menu-item" href="/cloud-migration-services">Cloud Migration Services</a>
																	<a class="menu-item" href="/cloud-optimization">Cloud Optimization</a>
																	<a class="menu-item" href="/data-center-modernization">Data Center Modernization</a>
																	<a class="menu-item" href="/application-mainframe-modernization">Application & Mainframe Modernization</a>
																	<a class="menu-item" href="/business-continuity-and-disaster-recovery">Business Continuity and Disaster Recovery</a>
																</ul>
																
															</div>
															<div class="col-lg-4">
																
															    <a class="box-icon mb0" href="/digital-transformation">
                                                                    <img src="/images/new/category/digital transformation.png" alt="digital transformation">
                                                                    <div class="d-inner">
                                                                        <h4 style="font-size:14px;">Digital Transformation</h4>
                                                                    </div>
                                                                </a>
																<ul style="margin-left:10px;">
																	<a class="menu-item" href="/microsoft-365">Microsoft 365</a>
																	<a class="menu-item" href="/sap-service">SAP</a>
																	<a class="menu-item" href="/data-analytics">Data Analytics</a>
																	<a class="menu-item" href="/devops">DevOps</a>
																	<a class="menu-item" href="/kubernetes-services">Kubernetes Services</a>
																	<a class="menu-item" href="/low-code-no-code">Low Code / No Code</a>
																</ul>
															</div>
														</div>
														
														</div>
														<div class="col-lg-5 mb-sm-30">
														<div class="row g-custom-x">
															<div class="col-lg-6">
															    <a class="box-icon mb0" href="/itsm-managed-services">
                                                                    <img src="/images/new/category/itsm l1 services.png" alt="itsm l1 services">
                                                                    <div class="d-inner">
                                                                        <h4 style="font-size:14px;">ITSM Managed Services</h4>
                                                                    </div>
                                                                </a>
																<ul style="margin-left:10px;">
																	<a class="menu-item" href="/l1-support-services">L1 Support Managed Services</a>
																	<a class="menu-item" href="/l2-tier-2-support-managed-services">L2 / Tier 2 Support Managed Services</a>
																	
																	<a class="menu-item" href="/deskside-support">Deskside Support Services</a>
																	<a class="menu-item" href="/asset-and-problem-management">Asset and Problem Management</a>
															
															</div>
																<div class="col-lg-6">
																    <a class="box-icon mb0" href="/managed-services">
                                                                    <img src="/images/new/category/managed services.png" alt="managed services">
                                                                    <div class="d-inner">
                                                                        <h4 style="font-size:14px;">Managed Services</h4>
                                                                    </div>
                                                                </a>
																<ul style="margin-left:10px;">
																	<a class="menu-item" href="#" id="cloud">Cloud Managed Services</a>
																	    <span style="position: relative;left: 43px;display:none;" id="aws" >
																	        <a class="menu-item" href="/aws-managed-services">AWS Managed Services</a>
																	        <a class="menu-item" href="/azure-managed-services">Azure Managed Services</a>
																	    </span>
																	<!--<a class="menu-item" href="/infrastructure-managed-services">Infrastructure Managed Services</a>-->
																	<a class="menu-item" href="/application-managed-services">Application Managed Services</a>
																	<a class="menu-item" href="/soc-and-noc">NOC & SOC</a>
																</ul>
																    <a class="box-icon mb0" href="/business-consulting">
                                                                    <img src="/images/new/category/offshore development.png" alt="business consulting">
                                                                    <div class="d-inner">
                                                                        <h4 style="font-size:14px;">Business Consulting</h4>
                                                                    </div>
                                                                </a>
                                                                <ul style="margin-left:10px;">
																	
																	<a class="menu-item" href="/rwaas">RWaaS - Remote Workforce as a Service</a>
																	<a class="menu-item" href="/vapt">VAPT</a>
																</ul>
															</div>
														</div>
														</div>
                                                    </div>
                                                    </div>
                                                </div>
                                            </li>
                                        </ul>
                                    </li>
                                    
									<li><a class="menu-item" href="">Knowledge Hub</a>
										<ul>
                                            <li><a class="menu-item" href="https://petabytz.com/blogs">Blogs</a></li>
                                            <li><a class="menu-item" href="/whitepaper">Whitepapers</a></li>
                                            <li><a class="menu-item" href="/casestudies">Case Studies</a></li>
											<li><a class="menu-item" href="/datasheets">Data Sheets</a></li>
											<li><a class="menu-item" href="/usecase">Use Cases</a></li>
                                        </ul>
									</li>
									<li><a class="menu-item" href="">Company</a>
                                        <ul class="mega">
                                            <li>
                                                <div class="container">
                                                    <div class="sb-menu p-4 pb-0">
                                                        <div class="row g-custom-x">
                                                            <div class="col-lg-5 mb-sm-30">
                                                                <img src="/images/logo/logo.png" alt="PetaBytz" width="100%">
                                                                <!--<h4>Get Hassle-Free and Personalized Support with PetaBytz L1 Support Services!</h4>-->
                                                                <!--<p>PetaBytz Technologies Inc. is a leading IT consulting, Data Science and Engineering, business solution, and systems integration firm with a unique blend of services.</p>-->
                                                            </div>
                                                            <div class="col-lg-3">
                                                                <a class="box-icon mb10" href="/about-us">
                                                                    <img src="/images/new/company/about.png" alt="PetaBytz">
                                                                    <div class="d-inner">
                                                                        <h4>About Us</h4>
                                                                    </div>
                                                                </a>
                                                                <a class="box-icon mb10" href="/clients">
                                                                    <img src="/images/new/company/clients.png" alt="clients">
                                                                    <div class="d-inner">
                                                                        <h4>Clients</h4>
                                                                    </div>
                                                                </a>
                                                                <a class="box-icon mb10" href="/our-partners">
                                                                    <img src="/images/new/company/partner.png" alt="partner">
                                                                    <div class="d-inner">
                                                                        <h4>Our Partners</h4>
                                                                    </div>
                                                                </a>
																<a class="box-icon mb10" href="/accreditation">
                                                                    <img src="/images/new/company/accreditation.png" alt="accreditation">
                                                                    <div class="d-inner">
                                                                        <h4>Accreditation</h4>
                                                                    </div>
                                                                </a>
                                                                <a class="box-icon mb10" href="/press-release">
                                                                    <img src="/images/new/company/press.png" alt="accreditation">
                                                                    <div class="d-inner">
                                                                        <h4>Press Release</h4>
                                                                    </div>
                                                                </a>
																<a class="box-icon mb10" href="/careers">
                                                                    <img src="/images/new/company/careers.png" alt="careers">
                                                                    <div class="d-inner">
                                                                        <h4>Careers</h4>
                                                                    </div>
                                                                </a>
                                                            </div>
                                                            <div class="col-lg-4">
                                                                <h4><i class="fa fa-map-marker"></i> &nbsp;Office Location</h4>
																<p style="color:#fb8b00;"><span id="india_cou"> INDIA </span> &nbsp; | &nbsp; <span id="usa_cou"> USA </span> &nbsp; | &nbsp; <span id="canada_cou"> CANADA </span></p>
																<p>&nbsp;</p>
																<img src="/images/new/india.png" alt="india" width="100%" height="50%" id="india_cou_i">
																<img src="/images/new/usa.png" alt="usa" width="100%" height="50%" id="usa_cou_i" style="display:none">
																<img src="/images/new/canada.png" alt="canada" width="100%" height="50%" id="canada_cou_i" style="display:none">
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </li>
                                        </ul>
                                    </li>
                                    <li><a class="menu-item" href="/contact-us">Contact Us</a></li>
                                    
                                </ul>
                            </div>
                            <div class="de-flex-col">
                                <div class="menu_side_area">
                                   
									<ul id="mainmenu">
                                    <li ><a class="" href="https://petabytz.com" style="color:#fb8b00;"><img src="/images/logo/india-flag.jpg" width="20px" alt="india" > India</a>
                                        <ul>
                                            <li><a class="menu-item" href="https://petabytz.com/usa"><img src="/images/logo/usa.jpg" width="20px" alt="usa"> USA</a></li>
                                            <li><a class="menu-item" href="https://petabytz.com/canada"><img src="/images/logo/canada.jpg" width="20px" alt="canada"> Canada</a></li>
                                        </ul>
                                    </li>
									</ul>
                                    <span id="menu-btn"></span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
   
        <!-- header close -->