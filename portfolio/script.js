const projects={

interview:{

title:"AI Interview Simulator",


overview:
"InterviewIQ is an AI-powered interview simulation platform that helps students prepare for technical interviews through coding rounds, aptitude tests, AI monitoring, and performance analytics.",

features:[

"AI Monitoring",

"Coding Round",

"Aptitude Test",

"Leaderboard",

"Resume Upload",

"Performance Analytics"

],

tech:[

"HTML",

"CSS",

"JavaScript",

"FastAPI",

"MongoDB"

],

challenges:
"Integrating frontend with backend, managing interview sessions, storing user performance, and designing a responsive dashboard.",

future:
"Voice AI interviewer, Generative AI feedback, company-specific interview modules, and multi-language support."

},
 cheatdetector: {

        title: "AI Cheat Detector",


        overview: "AI Cheat Detector is a web-based application that uses Artificial Intelligence to monitor candidates during online examinations. It detects suspicious activities in real time and helps maintain the integrity of online assessments.",

        features: [
            "Face Detection",
            "Multiple Person Detection",
            "Mobile Phone Detection",
            "Tab Switching Detection",
            "Real-time Monitoring",
            "Violation Reporting"
        ],

        tech: [
            "Python",
            "OpenCV",
            "TensorFlow",
            "HTML",
            "CSS",
            "JavaScript"
        ],

        challenges: "Achieving accurate real-time object detection while maintaining good performance and reducing false detections.",

        future: "Add eye tracking, voice monitoring, browser lockdown, and cloud-based report generation."

    },

    satellite: {

        title: "Generative AI Cloud Removal",



        overview: "A Generative AI-based system developed to remove clouds from high-resolution LISS-IV satellite imagery and reconstruct hidden land features for better geospatial analysis.",

        features: [
            "Cloud Detection",
            "Cloud Removal",
            "Image Reconstruction",
            "Satellite Image Enhancement",
            "High Resolution Processing",
            "Land Cover Analysis"
        ],

        tech: [
            "Python",
            "Generative AI",
            "Deep Learning",
            "OpenCV",
            "TensorFlow"
        ],

        challenges: "Reconstructing cloud-covered regions while preserving image quality and minimizing information loss.",

        future: "Support multi-spectral imagery, faster processing, and improved reconstruction using advanced diffusion models."

    }

};

function openProject(name){

    const p = projects[name];


    document.getElementById("popupTitle").innerHTML = p.title;

    document.getElementById("popupOverview").innerHTML = p.overview;

    let featureHTML = "";

    p.features.forEach(function(item){

        featureHTML += `<li>${item}</li>`;

    });

    document.getElementById("popupFeatures").innerHTML = featureHTML;

    let techHTML = "";

    p.tech.forEach(function(item){

        techHTML += `<span>${item}</span>`;

    });

    document.getElementById("popupTech").innerHTML = techHTML;

    document.getElementById("popupChallenges").innerHTML = p.challenges;

    document.getElementById("popupFuture").innerHTML = p.future;

    document.getElementById("projectPopup").style.display = "flex";

}

function closePopup(){

    document.getElementById("projectPopup").style.display = "none";

}

window.onclick = function(e){

    const popup = document.getElementById("projectPopup");

    if(e.target == popup){

        popup.style.display = "none";

    }

}