// kiki.js

    var d = new Date();

    console.log(" "); 
    
    info("Start of kiki.js");

    

    println(getTime() + "   Beginning of kiki.js");

    createOutputDir();




    var count = 0;
	
	var limit = 16;

	while (count < limit ) {

		document.getElementById("myID").innerHTML = document.getElementById("myID").innerHTML + count +  zonk() +  "<br>";
		
		count++;

	}

    addToTextPanel("This is some text in the text panel.");


    println(getTime() + "   End of kiki.js");

	
	
			
	function zonk(){

		return(" ....from kiki.js zonk() function");

	}


    function info(msg){

        var d = new Date(); 
        
        console.log(getTime() + " INFO: " + msg);
            
    }

    function getTime(){

        var date = new Date();

        var hour = date.getHours();
    
        hour = (hour < 10 ? "0" : "") + hour;

        var min  = date.getMinutes();
    
        min = (min < 10 ? "0" : "") + min;

        var sec  = date.getSeconds();
        
        sec = (sec < 10 ? "0" : "") + sec;

        var time = hour + ":" + min + ":" + sec;

        return time;

    }
	

    function println(msg){

        document.getElementById("myID").innerHTML = document.getElementById("myID").innerHTML + msg + "<br>";

    }

    function addToTextPanel(msg){

        document.getElementById("textPanel").innerHTML = document.getElementById("textPanel").innerHTML + msg + "<br>";

    }

    function clearTextPanel(){

        document.getElementById("textPanel").innerHTML = "";

    }

    function submitTextInput(){

        var inputValue = document.getElementById("textInput").value;

        if(inputValue.trim() !== ""){

            addToTextPanel(inputValue);
            document.getElementById("textInput").value = "";

           

        }

    }

    function clearTextInput(){

        document.getElementById("textInput").value = "";

    }

    function loadBmpFile(){

        var filePath = document.getElementById("bmpInput").value;

        if(filePath.trim() !== ""){

            var img = document.createElement("img");
            img.src = filePath;
            img.style.maxWidth = "100%";
            img.style.maxHeight = "400px";
            img.onerror = function(){
                document.getElementById("bmpDisplay").innerHTML = "<p style='color: red;'>Error loading image: " + filePath + "</p>";
            };
            img.onload = function(){
                document.getElementById("bmpDisplay").innerHTML = "";
                document.getElementById("bmpDisplay").appendChild(img);
                addToTextPanel("Loaded image: " + filePath);
            };

        }

    }   



    
    // createOutputDir: Node.js-capable function to create an "Output" directory
    // - When run in Node.js it will create the directory at process.cwd()/Output
    // - When run in a browser, it logs that FS access is not available
    function createOutputDir(callback){

        var isNode = (typeof process !== 'undefined' && process.versions && process.versions.node);

        if(!isNode){
            console.log('createOutputDir: filesystem access not available in this environment (browser).');
            if(typeof callback === 'function') callback(new Error('FS not available'));
            return;
        }

        try{
            var fs = require('fs');
            var path = require('path');
            var dir = path.join(process.cwd(), 'Output');

            if(!fs.existsSync(dir)){
                fs.mkdirSync(dir, { recursive: true });
                console.log('createOutputDir: Created Output directory at ' + dir);
            } else {
                console.log('createOutputDir: Output directory already exists at ' + dir);
            }

            if(typeof callback === 'function') callback(null, dir);

        } catch(err){
            console.error('createOutputDir: Error creating Output directory', err);
            if(typeof callback === 'function') callback(err);
        }

    }
    



