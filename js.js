const jobs = [
  {id:1, company:"Google", position:"Frontend Developer", location:"Dhaka", type:"Full-time", salary:"80,000 BDT", description:"Work on scalable frontend systems.", status:"all"},
  {id:2, company:"Microsoft", position:"Backend Developer", location:"Remote", type:"Full-time", salary:"95,000 BDT", description:"Build secure APIs.", status:"all"},
  {id:3, company:"Tesla", position:"UI Designer", location:"USA", type:"Remote", salary:"120,000 USD", description:"Design modern UI.", status:"all"},
  {id:4, company:"Meta", position:"React Developer", location:"Remote", type:"Full-time", salary:"100,000 USD", description:"Build React apps.", status:"all"},
  {id:5, company:"Amazon", position:"Cloud Engineer", location:"India", type:"Full-time", salary:"90,000 INR", description:"AWS infrastructure.", status:"all"},
  {id:6, company:"Netflix", position:"Software Engineer", location:"USA", type:"Full-time", salary:"130,000 USD", description:"Streaming systems.", status:"all"},
  {id:7, company:"Spotify", position:"Node Developer", location:"Sweden", type:"Remote", salary:"85,000 USD", description:"Music backend systems.", status:"all"},
  {id:8, company:"Pathao", position:"Junior Developer", location:"Dhaka", type:"Full-time", salary:"50,000 BDT", description:"Local product development.", status:"all"},
];

let currentTab = "all";

const jobContainer = document.getElementById("jobContainer");
const emptyState = document.getElementById("emptyState");

function renderJobs(){
  jobContainer.innerHTML = "";

  const filtered = currentTab === "all" 
    ? jobs 
    : jobs.filter(job => job.status === currentTab);

  document.getElementById("tabCount").innerText = filtered.length + " Jobs";

  if(filtered.length === 0){
    emptyState.classList.remove("hidden");
  } else {
    emptyState.classList.add("hidden");
  }

  filtered.forEach(job => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <h3>${job.company}</h3>
      <p><strong>${job.position}</strong></p>
      <p>${job.location} | ${job.type}</p>
      <p>Salary: ${job.salary}</p>
      <p>${job.description}</p>
      <div class="buttons">
        <button class="interview-btn" onclick="updateStatus(${job.id}, 'interview')">Interview</button>
        <button class="rejected-btn" onclick="updateStatus(${job.id}, 'rejected')">Rejected</button>
      </div>
      <button class="delete-btn" onclick="deleteJob(${job.id})">Delete</button>
    `;

    jobContainer.appendChild(card);
  });

  updateCounts();
}

function updateStatus(id, status){
  const job = jobs.find(j => j.id === id);
  job.status = status;
  renderJobs();
}

function deleteJob(id){
  const index = jobs.findIndex(j => j.id === id);
  jobs.splice(index,1);
  renderJobs();
}

function updateCounts(){
  document.getElementById("allCount").innerText = jobs.length;
  document.getElementById("interviewCount").innerText = jobs.filter(j=>j.status==="interview").length;
  document.getElementById("rejectedCount").innerText = jobs.filter(j=>j.status==="rejected").length;
}

document.querySelectorAll(".tab").forEach(tab=>{
  tab.addEventListener("click", function(){
    document.querySelectorAll(".tab").forEach(t=>t.classList.remove("active"));
    this.classList.add("active");
    currentTab = this.dataset.tab;
    renderJobs();
  });
});

renderJobs();











const div = document.createElement("div");
div.innerText = "Hello";
document.body.appendChild(div);

