let provider;
let signer;
let contract;

const contractAddress = "PASTE_CONTRACT_ADDRESS_DI_SINI";
const abi = [
  "function vote(string _candidate)",
  "function getVotes(string _candidate) view returns (uint256)",
  "function getCandidates() view returns (string[] memory)"
];

async function connectWallet() {
  if (!window.ethereum) {
    alert("Install MetaMask dulu!");
    return;
  }

  provider = new ethers.BrowserProvider(window.ethereum);
  await provider.send("eth_requestAccounts", []);
  signer = await provider.getSigner();
  contract = new ethers.Contract(contractAddress, abi, signer);

  loadCandidates();
}

async function loadCandidates() {
  const candidates = await contract.getCandidates();
  const container = document.getElementById("candidates");
  container.innerHTML = "";

  for (const name of candidates) {
    const votes = await contract.getVotes(name);

    const div = document.createElement("div");
    div.className = "candidate";
    div.innerHTML = `
      <h3>${name}</h3>
      <p>Votes: ${votes}</p>
      <button onclick="vote('${name}')">Vote</button>
    `;
    container.appendChild(div);
  }
}

async function vote(name) {
  try {
    const tx = await contract.vote(name);
    await tx.wait();
    alert("Vote berhasil!");
    loadCandidates();
  } catch (err) {
    alert("Kamu sudah vote!");
  }
}
