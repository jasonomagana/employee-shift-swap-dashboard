// This is my array of objects of all creative employees

const employees = [
    {
        id: 1,
        name: 'Jason Magana',
        store: 'NSN 1233',
        shift: 'Morning',
        position: 'Shift Manager'
    },
    {
        id: 2,
        name: 'Pedro Diego',
        store: 'NSN 1233',
        shift: 'Afternoon',
        position: 'Crew Member'
    },
    {
        id: 3,
        name: 'Jack Johnson',
        store: 'NSN 1233',
        shift: 'Evening',
        position: 'Grill Cook'
    },
    {
        id: 4,
        name: 'El Martinez',
        store: 'NSN 1233',
        shift: 'Evening',
        position: 'Cashier'
    },
    {
        id: 5,
        name: 'Vicente Hernandez',
        store: 'NSN 1233',
        shift: 'Afternoon',
        position: 'Shift Manager'
    },
    {
        id: 6,
        name: 'Alison Gutierrez',
        store: 'NSN 1214',
        shift: 'Afternoon',
        position: 'Shift Manager'
    },
    {
        id: 7,
        name: 'Nancy Garcia',
        store: 'NSN 1214',
        shift: 'Afternoon',
        position: 'Crew Member'
    },
    {
        id: 8,
        name: 'Fredy Rosales',
        store: 'NSN 1214',
        shift: 'Evening',
        position: 'Grill Cook'
    },
    {
        id: 9,
        name: 'Samuel Hernandez',
        store: 'NSN 1214',
        shift: 'Evening',
        position: 'Cashier'
    },
    {
        id: 10,
        name: 'Ana Martinez',
        store: 'NSN 1214',
        shift: 'Morning',
        position: 'Shift Manager'
    }
];

// All swaprequests will be pushed onto this empty array
let swapRequest = [];

const load = localStorage.getItem('swaps');
if (load) {
    swapRequest = JSON.parse(load);
}

const employeeGrid = document.getElementById('employee-grid');
const swaps = document.getElementById('swap-requests');

function renderEmployees() {
    employeeGrid.innerHTML = '';
    
    employees.forEach(employee => {
        const div = document.createElement('div');
        div.className = 'employee-card';

        const name = document.createElement('p');
        name.textContent = employee.name;

        const store = document.createElement('p');
        store.textContent = `Store: ${employee.store}`;
        
        const shift = document.createElement('p');
        shift.textContent = `Shift: ${employee.shift}`

        const position = document.createElement('p');
        position.textContent = `Position: ${employee.position}`

        const button = document.createElement('button');
        button.textContent = 'Swap Shift';
        button.className = 'swap-btn';
        button.dataset.id = employee.id;

        div.appendChild(name);
        div.appendChild(store);
        div.appendChild(shift);
        div.appendChild(position);
        div.appendChild(button);

        employeeGrid.appendChild(div);

    });

}


function renderSwapRequests() {
    swaps.innerHTML = '';

    swapRequest.forEach((swap, index) => {
        const div = document.createElement('div');
        div.className = 'swap-card';

        const name = document.createElement('p');
        name.textContent = swap.name;

        const shift = document.createElement('p');
        shift.textContent = swap.shift;

        const store = document.createElement('p');
        store.textContent = swap.store;

        const position = document.createElement('p');
        position.textContent = swap.position;

        const status = document.createElement('p');
        status.textContent = `Status: ${swap.status}`;

        const acceptButton = document.createElement('button');
        acceptButton.textContent = 'Approve';
        acceptButton.className = 'approve-btn';
        acceptButton.dataset.index = index;
        acceptButton.dataset.action = 'approve';

        const rejectButton = document.createElement('button');
        rejectButton.textContent = 'Reject';
        rejectButton.className = 'reject-btn';
        rejectButton.dataset.index = index;
        rejectButton.dataset.action = 'reject';

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.className = 'delete-btn';
        deleteButton.dataset.index = index;
        deleteButton.dataset.action = 'delete';

        div.appendChild(name);
        div.appendChild(store);
        div.appendChild(shift);
        div.appendChild(position);
        div.appendChild(status);
        div.appendChild(acceptButton);
        div.appendChild(rejectButton);
        div.appendChild(deleteButton);

        swaps.appendChild(div);
    })
}


employeeGrid.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') {
        const employeeId = Number(e.target.dataset.id);

        const matchingEmployee = employees.find((employee) => employee.id === employeeId);

        const newRequest = {
            name: matchingEmployee.name,
            shift: matchingEmployee.shift,
            store: matchingEmployee.store,
            position: matchingEmployee.position,
            status: 'Pending'
        }

        swapRequest.push(newRequest);

        localStorage.setItem('swaps', JSON.stringify(swapRequest));

        renderSwapRequests();
       
    };
})

swaps.addEventListener('click', (e) => {
    if (e.target.classList.contains('approve-btn') || e.target.classList.contains('reject-btn') || e.target.classList.contains('delete-btn')) {
        const index = Number(e.target.dataset.index);
        const action = e.target.dataset.action;
        if (action === 'approve') {
            swapRequest[index].status = 'Approved';
        } else if (action === 'reject') {
            swapRequest[index].status = 'Rejected';
        } else if (action === 'delete') {
            const isConfirmed = confirm('Are you sure you want to delete this swap request?');

            if (isConfirmed) {
                swapRequest.splice(index, 1);
                
            }
        }

        localStorage.setItem('swaps', JSON.stringify(swapRequest));

        renderSwapRequests();
    }

})

renderEmployees();
renderSwapRequests();
