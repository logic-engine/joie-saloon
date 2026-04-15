   // Navbar scroll effect
        window.onscroll = function() {
            const nav = document.getElementById('navbar');
            if (window.pageYOffset > 50) {
                nav.classList.add('glass-nav');
                nav.classList.remove('py-4');
                nav.classList.add('py-2');
            } else {
                nav.classList.remove('glass-nav');
                nav.classList.add('py-4');
                nav.classList.remove('py-2');
            }
            
            // Reveal on scroll
            const reveals = document.querySelectorAll('.reveal');
            reveals.forEach(reveal => {
                const windowHeight = window.innerHeight;
                const revealTop = reveal.getBoundingClientRect().top;
                const revealPoint = 150;
                if (revealTop < windowHeight - revealPoint) {
                    reveal.classList.add('active');
                }
            });
        };

        // Booking Toggle
        function toggleBooking() {
            const modal = document.getElementById('booking-modal');
            modal.classList.toggle('hidden');
        }

        // Show toast
        function showMessage() {
            toggleBooking();
            const toast = document.getElementById('toast');
            toast.classList.remove('translate-y-20', 'opacity-0');
            setTimeout(() => {
                toast.classList.add('translate-y-20', 'opacity-0');
            }, 3000);
        }

        // Mobile Menu (Simple toggle)
        document.getElementById('menu-btn').addEventListener('click', () => {
            const navItems = document.querySelector('.md\\:flex');
            navItems.classList.toggle('hidden');
            navItems.classList.toggle('absolute');
            navItems.classList.toggle('top-16');
            navItems.classList.toggle('left-0');
            navItems.classList.toggle('right-0');
            navItems.classList.toggle('bg-black');
            navItems.classList.toggle('flex-col');
            navItems.classList.toggle('p-8');
            navItems.classList.toggle('items-center');
            navItems.classList.toggle('space-y-6');
            navItems.classList.toggle('space-x-8');
        });

        // Trigger initial reveal
        window.dispatchEvent(new Event('scroll'));
