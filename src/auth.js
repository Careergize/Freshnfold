import { createIcons, icons } from 'lucide';

const SESSION_KEY = 'freshfold-session';
export function getSession(){try{const value=sessionStorage.getItem(SESSION_KEY);if(value==='signed-in')return {role:'staff'};const session=JSON.parse(value);return session&&(session.role==='staff'||(session.role==='customer'&&session.customerId==='olivia-rhye'))?session:null;}catch{return null;}}
export const isSignedIn = () => Boolean(getSession());
let loginRole='customer';

export function signOut() {
  sessionStorage.removeItem(SESSION_KEY);
  window.location.hash = '/login';
}

export function renderLogin(onSignIn) {
  document.title = 'Sign in — FreshFold';
  document.querySelector('#app').innerHTML = `
    <main class="ff-auth min-h-screen grid lg:grid-cols-2 bg-[#fffaf3] text-[#242621]">
      <section class="hidden lg:flex flex-col justify-between bg-[#eee4d7] text-[#242621] p-12 xl:p-16 relative overflow-hidden">
        <div class="absolute w-[600px] h-[600px] border border-[#d8c7b1] rounded-full -bottom-48 -right-48"></div>
        <div class="absolute w-[440px] h-[440px] border border-[#d8c7b1] rounded-full -bottom-28 -right-28"></div>
        <div class="flex items-center gap-3 relative"><i data-lucide="washing-machine" class="w-9 h-9"></i><span class="text-3xl font-bold tracking-tight">freshfold.</span></div>
        <div class="relative max-w-lg py-14">
          <h1 class="text-5xl xl:text-6xl font-semibold leading-[1.12] tracking-[-2px] mt-7">Fresh laundry.<br>Happy customers.<br>A simpler day.</h1>
          <p class="text-[#817665] text-base leading-7 mt-6 max-w-sm">${loginRole==='customer'?'Your clothes, your schedule, your peace of mind. Track every order and arrange your next fresh start.':'Bring your orders, customers, and daily operations together in one thoughtful workspace.'}</p>
          <div class="mt-10 rounded-xl bg-[#fffaf3]/60 border border-[#dfd0bc] p-6 max-w-sm">
            <div class="flex items-center gap-3"><span class="p-3 rounded-lg bg-[#f5d9be] text-[#b64a17]"><i data-lucide="package-check" class="w-6 h-6"></i></span><div><p class="font-medium">Everything in its place</p><p class="text-sm text-[#817665] mt-1">From the first pickup to the final fold.</p></div></div>
            <div class="flex gap-2 mt-5"><span class="bg-[#fffaf3]/60 text-xs px-3 py-1.5 rounded-full">Orders</span><span class="bg-[#fffaf3]/60 text-xs px-3 py-1.5 rounded-full">Customers</span><span class="bg-[#fffaf3]/60 text-xs px-3 py-1.5 rounded-full">Payments</span></div>
          </div>
        </div>
        <p class="text-xs text-[#978570] relative">© 2026 FreshFold. A little care goes a long way.</p>
      </section>
      <section class="flex flex-col justify-center px-6 py-12 sm:px-14 min-h-screen bg-[#fffaf3]">
        <div class="w-full max-w-sm mx-auto">
          <div class="flex lg:hidden items-center gap-2 mb-12 text-[#b74716]"><i data-lucide="washing-machine" class="w-8 h-8"></i><span class="text-2xl font-bold">freshfold.</span></div>
          <a href="#/" class="inline-flex text-sm text-[#b74716] mb-6">Back to FreshFold</a><h2 class="text-3xl font-semibold tracking-tight">Welcome back</h2>
          <p class="text-[#8a8174] mt-3 mb-8">${loginRole==='customer'?'Sign in to track your laundry and book a pickup.':'Sign in to manage your laundry business.'}</p><div class="login-roles" role="group" aria-label="Account type"><button type="button" data-login-role="customer" aria-pressed="${loginRole==='customer'}">Customer</button><button type="button" data-login-role="staff" aria-pressed="${loginRole==='staff'}">Staff</button></div>
          <form id="login-form" class="space-y-5">
            <label class="block text-sm font-medium" for="login-email">Email address<input id="login-email" name="email" type="email" autocomplete="username" placeholder="you@freshfold.in" class="field !py-3" required></label>
            <div><label class="block text-sm font-medium" for="login-password">Password</label><div class="relative"><input id="login-password" name="password" type="password" autocomplete="current-password" placeholder="Enter your password" class="field !py-3 !pr-12" required aria-describedby="login-error"><button type="button" id="toggle-password" class="absolute right-3 top-3 text-[#8a8174] p-1" aria-label="Show password" aria-pressed="false"><i data-lucide="eye" class="w-5 h-5"></i></button></div></div>
            <p id="login-error" class="text-sm text-red-700 hidden" role="alert"></p>
            <button class="btn primary w-full !py-3" type="submit">Sign in</button>
          </form>
          <div class="mt-7 p-4 rounded-lg border border-[#e7d8c5] bg-[#f3eadd] text-sm"><p class="font-medium text-[#a64b21]">Explore the demo</p><p class="mt-2 text-[#8b7a64]">Email: <span class="select-all">${loginRole==='customer'?'olivia.rhye@gmail.com':'alex@freshfold.in'}</span><br>Password: <span class="select-all">FreshFold123!</span></p><button id="fill-demo" class="mt-3 text-[#b74716] font-medium text-sm" type="button">Use demo credentials</button></div>
          <p class="text-xs text-[#9b8c78] leading-5 mt-6">Demo sign-in for this prototype. Your session stays active in this tab until you sign out or close it.</p>
        </div>
      </section>
    </main>`;
  createIcons({ icons });
  document.querySelectorAll('[data-login-role]').forEach(button=>button.onclick=()=>{loginRole=button.dataset.loginRole;renderLogin(onSignIn);});
  const email = document.querySelector('#login-email');
  const password = document.querySelector('#login-password');
  const error = document.querySelector('#login-error');
  document.querySelector('#fill-demo').onclick = () => {
    email.value = loginRole==='customer'?'olivia.rhye@gmail.com':'alex@freshfold.in';
    password.value = 'FreshFold123!';
    error.classList.add('hidden');
    document.querySelector('#login-form button[type=submit]').focus();
  };
  document.querySelector('#toggle-password').onclick = e => {
    const show = password.type === 'password';
    password.type = show ? 'text' : 'password';
    e.currentTarget.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
    e.currentTarget.setAttribute('aria-pressed', String(show));
    e.currentTarget.innerHTML = `<i data-lucide="${show ? 'eye-off' : 'eye'}" class="w-5 h-5"></i>`;
    createIcons({ icons });
  };
  document.querySelector('#login-form').onsubmit = e => {
    e.preventDefault();
    if (email.value.trim().toLowerCase() !== (loginRole==='customer'?'olivia.rhye@gmail.com':'alex@freshfold.in') || password.value !== 'FreshFold123!') {
      error.textContent = 'Incorrect email or password. Try the demo credentials below.';
      error.classList.remove('hidden');
      password.setAttribute('aria-invalid', 'true');
      password.focus();
      return;
    }
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(loginRole==='customer'?{role:'customer',customerId:'olivia-rhye',name:'Olivia Rhye',email:'olivia.rhye@gmail.com'}:{role:'staff'}));
    onSignIn();
  };
}
