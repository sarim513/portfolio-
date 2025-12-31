# AN Technologies Portfolio Website

A complete portfolio website for AN Technologies software house with admin panel for client message management.

## Features

### Main Website (index.html)
- Professional portfolio design
- Services showcase:
  - Web Development
  - Mobile App Development (iOS & Android)
  - Social Media Management
  - Graphic Designing
  - POS Software
  - Custom Software Development
- Contact form for client inquiries
- Responsive design for all devices

### Admin Panel
- **Access Methods:**
  1. Direct access: Open `admin.html` in browser
  2. Secret access: Triple-click on "AN Technologies" logo on main website

- **Login Credentials:**
  - Password: `admin123`

### Admin Features
- View all client messages
- Dashboard with statistics
- Delete messages
- Message filtering by service type
- Real-time message count

## How to Use

1. **Main Website:**
   - Open `index.html` in any web browser
   - Clients can fill contact form to send messages
   - All messages are stored locally in browser

2. **Admin Access:**
   - Method 1: Open `admin.html` directly
   - Method 2: Triple-click the logo on main website
   - Enter password: `admin123`

3. **Message Management:**
   - View all client messages in admin panel
   - See statistics and analytics
   - Delete unwanted messages

## Files Structure
```
portfolio/
├── index.html      # Main portfolio website
├── admin.html      # Admin panel (direct access)
├── style.css       # Styling for both pages
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## Customization

### Change Admin Password
Edit the password in both files:
- `script.js` line: `if (password === 'admin123')`
- `admin.html` line: `if (password === 'admin123')`

### Add More Services
1. Add new option in contact form select dropdown
2. Update service mapping in `getServiceName()` function
3. Add new service card in services section

### Contact Information
Update contact details in `index.html`:
- Email address
- Phone number
- Address

## Browser Compatibility
- Works in all modern browsers
- Uses localStorage for message storage
- No server required - runs completely client-side

## Security Note
This is a basic implementation using localStorage. For production use, consider:
- Server-side message storage
- Proper authentication system
- Database integration
- Email notifications for new messages