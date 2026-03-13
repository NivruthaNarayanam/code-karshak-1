// Gmail parsing
if (window.location.hostname.includes("mail.google.com")) {
  setInterval(() => {
    let emails = document.querySelectorAll('div[role="main"] .zA');
    emails.forEach(email => {
      email.addEventListener('click', () => {
        setTimeout(() => {
          let subjectEl = document.querySelector('h2.hP');
          let bodyEl = document.querySelector('.a3s');

          if (subjectEl && bodyEl) {
            const subject = subjectEl.innerText;
            const body = bodyEl.innerText;

            const newOpportunity = { title: subject, url: window.location.href, notes: body };

            chrome.storage.local.get({ opportunities: [] }, (result) => {
              const updated = [...result.opportunities, newOpportunity];
              chrome.storage.local.set({ opportunities: updated }, () => {
                console.log("Opportunity saved from Gmail:", newOpportunity);
              });
            });
          }
        }, 1000);
      });
    });
  }, 3000);
}

// WhatsApp Web parsing
if (window.location.hostname.includes("web.whatsapp.com")) {
  setInterval(() => {
    let chats = document.querySelectorAll('div.copyable-text');
    chats.forEach(chat => {
      let text = chat.innerText;
      if (text && text.toLowerCase().includes("opportunity")) {
        const newOpportunity = { title: 'WhatsApp Message', url: '', notes: text };

        chrome.storage.local.get({ opportunities: [] }, (result) => {
          const ops = result.opportunities || [];
          if (!ops.find(o => o.notes === text)) {
            ops.push(newOpportunity);
            chrome.storage.local.set({ opportunities: ops }, () => {
              console.log('Opportunity saved from WhatsApp:', text);
            });
          }
        });
      }
    });
  }, 5000);
}

// LinkedIn parsing
if (window.location.hostname.includes("linkedin.com")) {
  setInterval(() => {
    let posts = document.querySelectorAll('.feed-shared-update-v2__description, .update-components-text');
    posts.forEach(post => {
      let text = post.innerText;
      if (text && text.toLowerCase().includes("opportunity")) {
        const newOpportunity = { title: 'LinkedIn Post', url: window.location.href, notes: text };

        chrome.storage.local.get({ opportunities: [] }, (result) => {
          const ops = result.opportunities || [];
          if (!ops.find(o => o.notes === text)) {
            ops.push(newOpportunity);
            chrome.storage.local.set({ opportunities: ops }, () => {
              console.log('Opportunity saved from LinkedIn:', text);
            });
          }
        });
      }
    });
  }, 5000);
}