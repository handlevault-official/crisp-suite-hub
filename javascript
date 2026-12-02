  function openLobby(){
    $("#lobbyUI").classList.remove("hidden");
    $("#hvLowerHub").classList.remove("hidden");
    $("#readout").classList.remove("hidden");
    $$(".spot-btn").forEach(b=>b.classList.remove("active"));
  }
  function hideLobby(){
    $("#lobbyUI").classList.add("hidden");
  }
  $("#lobbyImage").addEventListener("click",openLobby);
  $("#lobbyImage").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openLobby();}});
  $("#lobbyImage").addEventListener("error",()=>{
    $("#lobbyImage").classList.add("hidden");
    $("#imageFallback").classList.remove("hidden");
  });
  $("#imageFallback").addEventListener("click",openLobby);
  $("#imageFallback").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openLobby();}});
  $("#hideLobby").addEventListener("click",hideLobby);
