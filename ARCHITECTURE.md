# IPFS Website Generator - Complete User Flow

## User Journey Diagram

```mermaid
flowchart TD
    Start([👤 User Visits Platform]) --> Verify{🔐 Verify Token<br/>Ownership}
    
    Verify -->|Token Valid| BuyDomain[🛒 User Buys Domain<br/>at NameCheap/GoDaddy<br/>example.com]
    Verify -->|No Token| End1([❌ Access Denied])
    
    BuyDomain --> SubmitForm[📝 User Submits Form<br/>Domain: example.com<br/>Prompt: Dark mode, neon style]
    
    SubmitForm --> Lambda[☁️ Serverless Lambda<br/>Vercel/Cloudflare]
    
    Lambda --> CloneTemplate[📋 Clone Template<br/>from YOUR GitHub]
    
    CloneTemplate --> ExtractCSS[📄 Extract App.css<br/>from template]
    
    ExtractCSS --> SendAI[🤖 Send to OpenAI API<br/>Prompt + CSS]
    
    SendAI --> WaitAI[⏳ Wait for AI Response]
    
    WaitAI --> GetAI[✅ Get Modified CSS<br/>from OpenAI]
    
    GetAI --> CreateRepo[📁 Create GitHub Repo<br/>YourOrg/user-example-com]
    
    CreateRepo --> PushCode[⬆️ Push Template Code<br/>+ AI-modified CSS<br/>+ constants.ts domain]
    
    PushCode --> AddSecrets[🔑 Add GitHub Secrets<br/>PINATA_JWT<br/>CLOUDFLARE_API_TOKEN]
    
    AddSecrets --> TriggerAction[⚙️ Trigger GitHub Actions<br/>via GitHub API]
    
    TriggerAction --> BuildReact[🏗️ GitHub Actions:<br/>npm install<br/>npm run build]
    
    BuildReact --> CreateCAR[📦 Create CAR File<br/>ipfs-car pack<br/>→ Get CID]
    
    CreateCAR --> UploadPinata[📤 Upload to Pinata<br/>.car method<br/>→ Content on IPFS]
    
    UploadPinata --> WaitAction[⏳ Wait for Action<br/>to Complete]
    
    WaitAction --> GetCID[✅ Get CID from<br/>Action Output]
    
    GetCID --> AddDomainCF[➕ Backend: Add Domain<br/>to YOUR Cloudflare<br/>Account]
    
    AddDomainCF --> CreateDNS[🌐 Create DNS Records<br/>Type: TXT<br/>Name: _dnslink.example.com<br/>Value: dnslink=/ipfs/CID]
    
    CreateDNS --> GetNS[📋 Get Cloudflare<br/>Nameservers<br/>ns1.cloudflare.com<br/>ns2.cloudflare.com]
    
    GetNS --> ReturnUser[📧 Return to User:<br/>• Nameservers<br/>• IPFS URLs<br/>• Instructions]
    
    ReturnUser --> UserCopies[📋 User Copies<br/>Nameservers]
    
    UserCopies --> UpdateNC[🔧 User Updates<br/>NameCheap:<br/>Custom DNS<br/>Paste nameservers]
    
    UpdateNC --> Wait48[⏳ Wait 24-48 hours<br/>DNS Propagation]
    
    Wait48 --> Live[🎉 Website LIVE!<br/>https://example.com<br/>Decentralized on IPFS]
    
    style Start fill:#4CAF50,stroke:#2E7D32,color:#fff
    style Verify fill:#FF9800,stroke:#F57C00,color:#fff
    style Lambda fill:#2196F3,stroke:#1565C0,color:#fff
    style SendAI fill:#9C27B0,stroke:#6A1B9A,color:#fff
    style CreateRepo fill:#00BCD4,stroke:#0097A7,color:#fff
    style TriggerAction fill:#FF5722,stroke:#D84315,color:#fff
    style BuildReact fill:#3F51B5,stroke:#283593,color:#fff
    style CreateCAR fill:#009688,stroke:#00695C,color:#fff
    style UploadPinata fill:#FF4081,stroke:#C51162,color:#fff
    style CreateDNS fill:#FFEB3B,stroke:#F57F17,color:#000
    style Live fill:#4CAF50,stroke:#2E7D32,color:#fff
    style End1 fill:#F44336,stroke:#C62828,color:#fff
```

## System Architecture - Sequential Flow

```mermaid
sequenceDiagram
    participant User as 👤 User
    participant Platform as 🌐 Your Platform
    participant Blockchain as ⛓️ Blockchain
    participant Backend as ☁️ Serverless Backend
    participant Template as 📁 Template Repo
    participant AI as 🤖 OpenAI API
    participant GitHub as 📁 GitHub (New Repo)
    participant Actions as ⚙️ GitHub Actions
    participant Pinata as 📌 Pinata
    participant IPFS as 🌍 IPFS Network
    participant CF as ☁️ Cloudflare
    participant NC as 🏢 NameCheap
    participant EndUsers as 🌐 End Users

    User->>Platform: 1. Connect wallet + submit request
    Platform->>Blockchain: 2. Verify token ownership
    Blockchain-->>Platform: ✅ Token valid
    
    Platform->>Backend: 3. API Call (domain + prompt)
    Backend->>Template: 4. Clone template code
    Template-->>Backend: Template files
    
    Backend->>AI: 5. Send CSS + user prompt
    AI-->>Backend: Modified CSS
    
    Backend->>GitHub: 6. Create new repo (user-example-com)
    Backend->>GitHub: 7. Push code (template + AI CSS)
    Backend->>GitHub: 8. Add secrets (PINATA_JWT)
    
    Backend->>Actions: 9. Trigger workflow via GitHub API
    Actions->>Actions: 10. npm install + npm build
    Actions->>Actions: 11. Create CAR file → CID
    Actions->>Pinata: 12. Upload CAR
    Pinata->>IPFS: 13. Pin to IPFS network
    Actions-->>Backend: 14. Return CID
    
    Backend->>CF: 15. Add domain to YOUR CF account
    Backend->>CF: 16. Create _dnslink TXT record
    CF-->>Backend: Nameservers (ns1/ns2.cloudflare.com)
    
    Backend-->>User: 17. Return: Nameservers + IPFS URLs
    
    User->>NC: 18. Update DNS at NameCheap
    Note over NC: Wait 24-48h for propagation
    
    NC->>CF: 19. Points to Cloudflare nameservers
    CF->>IPFS: 20. Resolves DNSLink to CID
    
    EndUsers->>CF: 21. Visit example.com
    CF->>IPFS: 22. Fetch content by CID
    IPFS-->>EndUsers: 23. ✅ Website loads!
```

## Cost Structure

| Component | Provider | Cost | Who Pays |
|-----------|----------|------|----------|
| Serverless Backend | Vercel/CF Workers | FREE (up to limits) | You |
| Serverless Backend | Vercel/CF Workers | FREE (up to limits) | You |
| GitHub Actions | GitHub | FREE (public repos) | You |
| OpenAI API | OpenAI | ~$0.002-0.03/request | You or User |
| Pinata Storage | Pinata | Paid plan required | You |
| DNS Management | Cloudflare | FREE | You |
| Domain Registration | NameCheap | $10-15/year | User |

## Required Credentials

**GitHub Secrets (in YOUR GitHub repo):**
- `PINATA_JWT` - For uploading CAR files to IPFS
- `CLOUDFLARE_API_TOKEN` - For managing DNS across all user domains

**Per-User Storage (in YOUR database):**
- Domain name
- Repository name
- Deployment CID
- User wallet address (for verification)

**Note:** Zone ID is looked up dynamically, no need to store it!

## Missing Considerations

1. **Ongoing Updates**: User wants to change style again?
   - Store user credentials/session
   - Re-trigger same workflow with new prompt
   - New CID → Update DNS automatically

2. **Repository Ownership**: 
   - User gets read-only access to their repo?
   - Or fully private, you manage everything?

3. **Subdomain Option**: Instead of full domain:
   - user123.yourplatform.com
   - You control DNS completely
   - No user NameCheap steps needed

4. **Build Time**: 
   - React build: ~30 seconds
   - Total flow: 2-3 minutes
   - User waits or gets notification?

5. **Failure Handling**:
   - AI timeout?
   - Build fails?
   - IPFS upload fails?
   - Refund/retry logic?

