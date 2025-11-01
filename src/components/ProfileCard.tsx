import { useState, useEffect } from 'react';
import { Crown, Sparkles, TrendingUp, Zap, Rocket, Code, Shield, FileText } from 'lucide-react';

interface VerifiedAccount {
  service_label: string;
  service_icon: string;
  url: string;
}

interface ProfileData {
  hash: string;
  display_name: string;
  profile_url: string;
  avatar_url: string;
  verified_accounts: VerifiedAccount[];
}

interface ProfileCardProps {
  data: ProfileData;
}

const sarcasticMessages: Record<string, string> = {
  GitHub: "Code? More like coping.",
  Instagram: "Aesthetic over function.",
  LinkedIn: "Professional oversharer.",
  "Stack Overflow": "Lives here rent-free."
};

const memeBackgrounds = [
  'https://images.pexels.com/photos/8370752/pexels-photo-8370752.jpeg',
  'https://images.pexels.com/photos/7567565/pexels-photo-7567565.jpeg',
  'https://images.pexels.com/photos/844124/pexels-photo-844124.jpeg',
  'https://images.pexels.com/photos/6771607/pexels-photo-6771607.jpeg'
];

const sarcasticSkills = [
  "Buying high, selling low since 2017",
  "Googling 'how to center a div' daily",
  "Hacked my own WiFi... by accident",
  "Blockchain expert (watched 1 YouTube video)",
  "Can't fix printer, but can fix blockchain",
  "Copy-pasting from StackOverflow: Pro level"
];

const ProfileCard = ({ data }: ProfileCardProps) => {
  const [hoveredIcon, setHoveredIcon] = useState<string | null>(null);
  const [currentBg, setCurrentBg] = useState(0);
  const [clickCount, setClickCount] = useState(0);
  const [currentSkill, setCurrentSkill] = useState(0);
  const [showWhitepaper, setShowWhitepaper] = useState(false);

  useEffect(() => {
    const bgInterval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % memeBackgrounds.length);
    }, 4000);

    const skillInterval = setInterval(() => {
      setCurrentSkill((prev) => (prev + 1) % sarcasticSkills.length);
    }, 3000);

    return () => {
      clearInterval(bgInterval);
      clearInterval(skillInterval);
    };
  }, []);

  const handleAvatarClick = () => {
    setClickCount(prev => prev + 1);
  };

  return (
    <div className="card-entrance w-full max-w-md">
      <div className="relative rounded-2xl shadow-2xl overflow-hidden border-4 border-yellow-400 card-border-pulse">
        {memeBackgrounds.map((bg, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentBg ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              backgroundImage: `url(${bg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
        ))}

        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-slate-900/85 to-slate-950/90 backdrop-blur-sm"></div>

        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="floating-emoji text-4xl absolute" style={{ left: '10%', top: '20%' }}>💎</div>
          <div className="floating-emoji text-4xl absolute" style={{ left: '85%', top: '15%', animationDelay: '1s' }}>🚀</div>
          <div className="floating-emoji text-4xl absolute" style={{ left: '15%', top: '80%', animationDelay: '2s' }}>📈</div>
          <div className="floating-emoji text-3xl absolute" style={{ left: '90%', top: '70%', animationDelay: '1.5s' }}>💰</div>
          <div className="floating-emoji text-3xl absolute" style={{ left: '5%', top: '50%', animationDelay: '2.5s' }}>👨‍💻</div>
          <div className="floating-emoji text-3xl absolute" style={{ left: '80%', top: '45%', animationDelay: '0.5s' }}>🔐</div>
        </div>

        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <div className="flex items-center gap-2 bg-red-500/90 backdrop-blur-sm px-3 py-1.5 rounded-full border-2 border-red-300 shadow-lg badge-wiggle">
            <TrendingUp className="w-4 h-4 text-red-900 rotate-animation" />
            <span className="text-xs font-bold text-red-900">Crypto Trader</span>
          </div>
          <div className="flex items-center gap-2 bg-blue-500/90 backdrop-blur-sm px-3 py-1.5 rounded-full border-2 border-blue-300 shadow-lg badge-wiggle" style={{ animationDelay: '0.2s' }}>
            <Code className="w-4 h-4 text-blue-900 sparkle-animation" />
            <span className="text-xs font-bold text-blue-900">10x Developer</span>
          </div>
          <div className="flex items-center gap-2 bg-slate-700/90 backdrop-blur-sm px-3 py-1.5 rounded-full border-2 border-slate-500 shadow-lg badge-wiggle" style={{ animationDelay: '0.4s' }}>
            <Shield className="w-4 h-4 text-slate-300 zap-pulse" />
            <span className="text-xs font-bold text-slate-300">Elite Hacker</span>
          </div>
        </div>

        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <div className="flex items-center gap-2 bg-yellow-500/90 backdrop-blur-sm px-3 py-1.5 rounded-full border-2 border-yellow-300 shadow-lg badge-wiggle">
            <Sparkles className="w-4 h-4 text-yellow-900 sparkle-animation" />
            <span className="text-xs font-bold text-yellow-900">Certified Procrastinator</span>
          </div>
          <div className="flex items-center gap-2 bg-green-500/90 backdrop-blur-sm px-3 py-1.5 rounded-full border-2 border-green-300 shadow-lg badge-wiggle" style={{ animationDelay: '0.3s' }}>
            <TrendingUp className="w-4 h-4 text-green-900 rotate-animation" />
            <span className="text-xs font-bold text-green-900">Stonks Expert</span>
          </div>
          <div className="flex items-center gap-2 bg-purple-500/90 backdrop-blur-sm px-3 py-1.5 rounded-full border-2 border-purple-300 shadow-lg badge-wiggle" style={{ animationDelay: '0.6s' }}>
            <Rocket className="w-4 h-4 text-purple-900 rocket-fly" />
            <span className="text-xs font-bold text-purple-900">To The Moon</span>
          </div>
        </div>

        <div className="relative z-10 p-8 flex flex-col items-center">
          <div className="relative group mb-4">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-yellow-400 via-green-500 via-blue-500 to-pink-600 holy-glow"></div>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-yellow-400 holy-glow-reverse"></div>
            <div className="relative">
              <div
                onClick={handleAvatarClick}
                className={`cursor-pointer ${clickCount > 5 ? 'avatar-spin-crazy' : 'avatar-pulse'}`}
              >
                <img
                  src={data.avatar_url}
                  alt={data.display_name}
                  className="w-32 h-32 rounded-full border-4 border-yellow-400 shadow-2xl relative z-10"
                />
                {clickCount > 5 && (
                  <div className="absolute inset-0 rounded-full border-4 border-red-500 animate-ping"></div>
                )}
              </div>
              <div className="absolute -top-2 -right-2 z-20">
                <Zap className="w-8 h-8 text-yellow-400 zap-pulse" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20">
                <div className="bg-slate-950/95 backdrop-blur-sm text-white text-xs px-3 py-2 rounded-lg whitespace-nowrap border-2 border-yellow-400 shadow-xl transform -translate-y-20 tooltip-shake">
                  Yes, this is my face. Please clap. 👏
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full border-8 border-transparent border-t-slate-950/95"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 mb-2">
            <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 tracking-tight text-glitch">
              {data.display_name}
            </h1>
            <Crown className="w-8 h-8 text-yellow-400 crown-wobble-crazy drop-shadow-[0_0_10px_rgba(250,204,21,0.8)]" />
          </div>

          <div className="flex items-center gap-2 mb-2">
            <p className="text-slate-300 text-sm italic job-title-slide">Currently funemployed</p>
            <span className="text-2xl blink-animation">😎</span>
          </div>

          <div className="bg-slate-800/60 backdrop-blur-sm border border-slate-600 rounded-lg px-4 py-2 mb-4 min-h-[50px] flex items-center justify-center skill-fade">
            <p className="text-slate-300 text-xs text-center italic">
              "{sarcasticSkills[currentSkill]}"
            </p>
          </div>

          <p className="text-slate-400 text-sm text-center mb-4 px-4 description-fade">
            Still waiting for my big break... since 2012.
            <br />
            <span className="text-xs text-slate-500">
              (Any day now... 📉)
            </span>
          </p>

          <button
            onClick={() => setShowWhitepaper(!showWhitepaper)}
            className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-600 text-white px-4 py-2 rounded-lg text-xs font-bold mb-4 hover:scale-105 transition-transform border-2 border-orange-300 shadow-lg button-pulse"
          >
            <FileText className="w-4 h-4" />
            {showWhitepaper ? 'Hide' : 'Read'} My White Paper
          </button>

          {showWhitepaper && (
            <div className="bg-slate-900/90 backdrop-blur-sm border-2 border-yellow-400 rounded-lg p-4 mb-4 w-full whitepaper-appear">
              <h3 className="text-yellow-400 font-bold text-sm mb-2 flex items-center gap-2">
                <Rocket className="w-4 h-4" />
                SHELBY COIN: The Future of Nothing
              </h3>
              <div className="text-slate-300 text-xs space-y-2">
                <p><strong className="text-pink-400">Abstract:</strong> Revolutionary blockchain technology that solves problems that don't exist.</p>
                <p><strong className="text-pink-400">Tokenomics:</strong> 100% premined. 90% for me. 10% for "the community."</p>
                <p><strong className="text-pink-400">Use Case:</strong> Literally none. But imagine the possibilities!</p>
                <p><strong className="text-pink-400">Team:</strong> Just me. I watched 3 crypto documentaries.</p>
                <p><strong className="text-pink-400">Roadmap:</strong></p>
                <ul className="list-disc list-inside text-xs ml-2 text-slate-400">
                  <li>Q1 2025: Create hype on Twitter</li>
                  <li>Q2 2025: More hype, maybe a meme</li>
                  <li>Q3 2025: Rugpull (just kidding... or am I?)</li>
                  <li>Q4 2025: Launch SHELBY COIN 2.0</li>
                </ul>
                <p className="text-yellow-400 text-center mt-2">🚀 TO THE MOON! 🚀</p>
              </div>
            </div>
          )}

          <div className="w-full h-1 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 mb-4 rounded-full divider-expand"></div>

          <div className="flex gap-4 justify-center flex-wrap mb-4">
            {data.verified_accounts.map((account, index) => (
              <a
                key={index}
                href={account.url}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setHoveredIcon(account.service_label)}
                onMouseLeave={() => setHoveredIcon(null)}
                className="relative group"
                style={{
                  animationDelay: `${index * 150}ms`
                }}
              >
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-slate-700/80 to-slate-800/80 backdrop-blur-sm border-2 border-slate-600 flex items-center justify-center transition-all duration-300 hover:scale-125 hover:rotate-12 hover:border-yellow-400 hover:shadow-2xl hover:shadow-yellow-500/50 icon-bounce-crazy cursor-pointer">
                  <img
                    src={account.service_icon}
                    alt={account.service_label}
                    className="w-8 h-8 filter brightness-0 invert opacity-90 group-hover:opacity-100 transition-all group-hover:scale-110"
                  />
                </div>

                {hoveredIcon === account.service_label && (
                  <div className="absolute -bottom-14 left-1/2 transform -translate-x-1/2 bg-slate-950/95 backdrop-blur-sm text-white text-xs px-3 py-2 rounded-lg whitespace-nowrap border-2 border-yellow-400 shadow-xl tooltip-appear z-20">
                    {sarcasticMessages[account.service_label]}
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full border-8 border-transparent border-b-yellow-400"></div>
                  </div>
                )}
              </a>
            ))}
          </div>

          <div className="text-center mb-4">
            <p className="text-xs text-slate-500 mb-1">Achievement Unlocked:</p>
            <div className="flex gap-2 justify-center flex-wrap">
              <span className="text-2xl hover:scale-125 transition-transform cursor-pointer" title="Survived a Bear Market">🐻</span>
              <span className="text-2xl hover:scale-125 transition-transform cursor-pointer" title="Got Hacked (Lost $50)">🔓</span>
              <span className="text-2xl hover:scale-125 transition-transform cursor-pointer" title="Hello World in 47 Languages">🌍</span>
              <span className="text-2xl hover:scale-125 transition-transform cursor-pointer" title="Used Incognito Mode">🕵️</span>
              <span className="text-2xl hover:scale-125 transition-transform cursor-pointer" title="Bought the Dip (It Dipped More)">📉</span>
            </div>
          </div>

          <a
            href={data.profile_url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white font-black rounded-full transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/50 uppercase tracking-wider text-sm button-pulse border-2 border-white/30"
          >
            View Full Profile 🔥
          </a>

          {clickCount > 5 && (
            <div className="mt-4 text-xs text-yellow-400 easter-egg-appear animate-pulse">
              🎉 You found the easter egg! Stop clicking me! 🎉
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
