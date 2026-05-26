const { execSync } = require('child_process');
try {
  const diff = execSync('git log -p src/components/Section1Hero.tsx').toString();
  console.log(diff.split('\n').filter(line => line.includes('img') || line.includes('ibb.co') || line.includes('http')).join('\n'));
} catch(e) {
  console.log(e);
}
