let menu = document.querySelector('#menu-btn');
let navbar = document.querySelector('.navbar');
let booknow = document.querySelector('#booknow');
let contactUs = document.querySelector('#contactUs');

menu.onclick = () =>{
    menu.classList.toggle('fa-times');
    navbar.classList.toggle('active');
}

let bookings = []; // Global array to store all bookings

contactUs.onclick = () =>{
    showModal("anasbhai@gmail.com \n +123-456-7890");
}

booknow.onclick = () => {
    let name = document.querySelector('#name').value.trim();
    let email = document.querySelector('#email').value.trim();
    let phone = document.querySelector('#phone').value.trim();
    let date = document.querySelector('#date').value.trim();

    if (!name || !email || !phone || !date) {
        showModal("Please fill all fields!");
        return;
    }

    // Check if email already exists
    let existingBooking = bookings.find(b => b.email === email);

    if (existingBooking) {
        showModal("You already have an appointment.");
    } else {
        // Add new booking
        bookings.push({ name, email, phone, date , completed: false});
        showModal("Booking successful!");
        document.getElementById('bookingForm').reset();

    }

    console.log(bookings); // just to check in console
}

window.onscroll = () =>{
    menu.classList.remove('fa-times');
    navbar.classList.remove('active');
}

// Function to open modal with message
function showModal(message) {
    document.getElementById('modal-message').textContent = message;
    document.getElementById('myModal').style.display = 'block';
  }
  
  // Close modal when clicking the "x"
  document.querySelector('.close-btn').onclick = function() {
    document.getElementById('myModal').style.display = 'none';
  }
  
  // Also close modal if user clicks outside the modal content
  window.onclick = function(event) {
    if (event.target == document.getElementById('myModal')) {
      document.getElementById('myModal').style.display = 'none';
    }
  }
  
  let bookingsLink = document.querySelector('#bookingsLink');
  let bookingsModal = document.getElementById('bookingsModal');
  let closeBookingsModal = document.getElementById('closeBookingsModal');
  let bookingsList = document.getElementById('bookingsList');
  
  bookingsLink.onclick = () => {
    let password = prompt("Enter password to view bookings:");
    if (password === "Admin") {
        showBookings();
    } else if (password !== null) { 
        alert("Incorrect password!");
    }
};

  
  closeBookingsModal.onclick = () => {
      bookingsModal.style.display = 'none';
  };
  
  // Close if clicked outside the modal
  window.addEventListener('click', (event) => {
      if (event.target == bookingsModal) {
          bookingsModal.style.display = 'none';
      }
  });
  
  function showBookings() {
    bookingsList.innerHTML = ''; // Clear previous list

    if (bookings.length === 0) {
        bookingsList.innerHTML = '<p>No bookings found.</p>';
    } else {
        bookings.forEach((booking, index) => {
            let bookingDiv = document.createElement('div');
            bookingDiv.classList.add('booking-item');

            if (booking.completed) {
                bookingDiv.style.backgroundColor = '#d4edda'; // light green background
                bookingDiv.style.border = '1px solid #c3e6cb'; 
                bookingDiv.style.padding = '10px';
                bookingDiv.style.borderRadius = '5px';
            }

            bookingDiv.innerHTML = `
                <p><strong>Name:</strong> ${booking.name}</p>
                <p><strong>Email:</strong> ${booking.email}</p>
                <p><strong>Phone:</strong> ${booking.phone}</p>
                <p><strong>Date:</strong> ${booking.date}</p>
                ${!booking.completed ? `
                    <button class="delete-booking" data-index="${index}">Delete</button>
                    <button class="complete-booking" data-index="${index}">Completed</button>
                ` : `<p style="color: green; font-weight: bold;">Completed</p>`}
                <hr>
            `;
            bookingsList.appendChild(bookingDiv);
        });

        document.querySelectorAll('.delete-booking').forEach(button => {
            button.onclick = (e) => {
                let index = e.target.getAttribute('data-index');
                bookings.splice(index, 1);
                showBookings();
            };
        });

        document.querySelectorAll('.complete-booking').forEach(button => {
            button.onclick = (e) => {
                let index = e.target.getAttribute('data-index');
                bookings[index].completed = true;
                showBookings();
            };
        });
    }

    bookingsModal.style.display = 'block';
}

  