import ProfileCard from './components/ProfileCard';

function App() {
  const profileData = {
    hash: "312c3b0576748abf53bf72dffb632a29a7d13ba450dac7202422a53437049efc",
    display_name: "RYAN SHELBY",
    profile_url: "https://gravatar.com/ryanshelbyllc",
    avatar_url: "https://2.gravatar.com/avatar/312c3b0576748abf53bf72dffb632a29a7d13ba450dac7202422a53437049efc",
    verified_accounts: [
      {
        service_label: "GitHub",
        service_icon: "https://gravatar.com/icons/github.svg",
        url: "https://gravatar.com/ryanshelbyllc/github"
      },
      {
        service_label: "Instagram",
        service_icon: "https://gravatar.com/icons/instagram.svg",
        url: "https://gravatar.com/ryanshelbyllc/instagram"
      },
      {
        service_label: "LinkedIn",
        service_icon: "https://gravatar.com/icons/linkedin.svg",
        url: "https://gravatar.com/ryanshelbyllc/linkedin"
      },
      {
        service_label: "Stack Overflow",
        service_icon: "https://gravatar.com/icons/stackoverflow.svg",
        url: "https://gravatar.com/ryanshelbyllc/stackoverflow"
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <ProfileCard data={profileData} />
    </div>
  );
}

export default App;
