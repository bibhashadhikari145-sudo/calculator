document.addEventListener("DOMContentLoaded",()=>{
	constloginform=document.getElementById("loginform");
	if(loginform){
		loginform.addEventListener("Submit",Function(E){
			e.preventDefault();
			const name= document.getElementById("studentName").value;
			const id= document.getElementById("student id").value;
			const teacher= document.getElementById("teacherName").value;
			const Password= document.getElimentbyid("examPassword").value;
			if(Password==="exam123"){
				sessionStorage.setItem("studentName",name);
				window.location.herf="exam.html";
			}else{
				alert("invalid exam Password!");
			}
		});
	}
	const eaxmform=document.getElementById("examform");
	if(examform){
		examform.addEventListener("Submit",Function(e){
			e.preventDefault();
			let score=0;
			if(document.querySelector("input[name="q1"]:checked")?.value==="paris")score++;
			if(document.querySelector("input[name="q2"]:checked")?.value==="javaScript")
				score++;
			window.location.herf=result.html?sscore=${score};
		});
	}
});
			
			