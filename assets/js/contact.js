// Gestion du formulaire de contact avec Formspree
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const submitBtn = document.getElementById('submitBtn');
            const formMessage = document.getElementById('formMessage');
            const originalBtnText = submitBtn.textContent;
            
            // Desactiver le bouton et afficher un message de chargement
            submitBtn.disabled = true;
            submitBtn.textContent = 'Envoi en cours...';
            formMessage.style.display = 'none';
            
            // Recuperer les donnees du formulaire
            const formData = new FormData(contactForm);
            
            try {
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });
                
                if (response.ok) {
                    // Succes
                    formMessage.textContent = 'Votre message a ete envoye avec succes ! Je vous repondrai dans les plus brefs delais.';
                    formMessage.className = 'form-message success';
                    formMessage.style.display = 'block';
                    contactForm.reset();
                } else {
                    // Erreur
                    formMessage.textContent = 'Une erreur s\'est produite. Veuillez reessayer ou me contacter directement.';
                    formMessage.className = 'form-message error';
                    formMessage.style.display = 'block';
                }
                
            } catch (error) {
                formMessage.textContent = 'Une erreur s\'est produite. Veuillez reessayer ou me contacter directement.';
                formMessage.className = 'form-message error';
                formMessage.style.display = 'block';
            } finally {
                // Reactiver le bouton
                submitBtn.disabled = false;
                submitBtn.textContent = originalBtnText;
            }
        });
    }
});
