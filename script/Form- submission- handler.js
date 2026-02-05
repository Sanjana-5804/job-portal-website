 // Form submission handler
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // In a real app, you would send the form data to a server here
            // This is just a demo of the UI flow
            document.getElementById('confirmationModal').classList.remove('hidden');
        });

        // Modal close handlers
        document.getElementById('closeModal').addEventListener('click', function() {
            document.getElementById('confirmationModal').classList.add('hidden');
        });

        document.getElementById('modalButton').addEventListener('click', function() {
            document.getElementById('confirmationModal').classList.add('hidden');
        });
