/* iPhone 12 recreation - shared behaviour
   All links are relative so the site works on GitHub Pages (username.github.io/repo/). */

var screenOff = false;        // power button state
var wakeNavigates = false;    // true on lock/home/camera pages: a tap on the black screen goes to the lock screen
var torchOn = false;          // torch state (separate from power state)
var passcodeCount = 0;
var savedBackground = null;

document.addEventListener("DOMContentLoaded", function () {
	var phone = document.getElementById("iphone");
	if (phone) {
		savedBackground = getComputedStyle(phone).backgroundImage; // keeps lockscreen / homescreen / camera wallpaper
		phone.addEventListener("click", function () {
			if (!screenOff) return;
			if (wakeNavigates) {
				window.location.href = "index.html";
			} else {
				setScreenOff(false);
			}
		});
	}
});

function setScreenOff(off) {
	var inner = document.getElementById("inner");
	var phone = document.getElementById("iphone");
	if (!inner || !phone) return;

	screenOff = off;
	if (off) {
		inner.style.opacity = "0";
		inner.style.cursor = "pointer";
		phone.style.backgroundImage = "none";
		phone.style.backgroundColor = "#000";
	} else {
		inner.style.opacity = "1";
		inner.style.cursor = "auto";
		phone.style.backgroundColor = "transparent";
		phone.style.backgroundImage = savedBackground || "";
	}
}

// Power button on the lock screen: first press = screen off, tap = screen on
function turnOff() {
	wakeNavigates = false;
	setScreenOff(!screenOff);
}

// Power button on home / camera / passcode: first press = screen off, next press/tap = lock screen
function turnOffLock() {
	if (!screenOff) {
		wakeNavigates = true;
		setScreenOff(true);
	} else {
		window.location.href = "index.html";
	}
}

// Torch button (lock screen only)
function changeColorTorch() {
	torchOn = !torchOn;
	var btn = document.getElementById("torchBtn");
	var img = document.getElementById("torchImg");
	if (!btn || !img) return;
	btn.style.backgroundColor = torchOn ? "#ffffff" : "#1d2145";
	img.src = torchOn ? "Images/Icons/torchDark.png" : "Images/Icons/torch.png";
}

// Passcode keypad: fills dots, stops at 6, then opens the home screen
function addFilledDot() {
	if (passcodeCount >= 6) return;
	passcodeCount++;

	var dot = document.getElementById("dot" + passcodeCount);
	if (dot) dot.style.backgroundColor = "#fff";

	if (passcodeCount === 6) {
		setTimeout(function () {
			window.location.href = "home.html";
		}, 500);
	}
}

// Android: go fullscreen (hides the address bar) on the first tap of every page
(function () {
	if (!document.documentElement.classList.contains("is-android")) return;
	function goFullscreen() {
		var el = document.documentElement;
		if (document.fullscreenElement || !el.requestFullscreen) return;
		el.requestFullscreen({ navigationUI: "hide" }).catch(function () {});
	}
	document.addEventListener("pointerdown", goFullscreen, { passive: true });
})();
