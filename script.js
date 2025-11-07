const eventsStore = [
  {
    title: 'INFJ Personality Type - Coffee Shop Meet & Greet',
    description: 'Being an INFJ',
    date: new Date(2024, 2, 23, 15),
    image:
      'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1037&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D%201037w',
    type: 'offline',
    attendees: 99,
    category: 'Hobbies and Passions',
    distance: 50,
  },
  {
    title:
      'NYC AI Users - AI Tech Talks, Demo & Social: RAG Search and Customer Experience',
    description: 'New York AI Users',
    date: new Date(2024, 2, 23, 11, 30),
    image:
      'https://images.unsplash.com/photo-1696258686454-60082b2c33e2?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    type: 'offline',
    attendees: 43,
    category: 'Technology',
    distance: 25,
  },
  {
    title: 'Book 40+ Appointments Per Month Using AI and Automation',
    description: 'New Jersey Business Network',
    date: new Date(2024, 2, 16, 14),
    image:
      'https://images.unsplash.com/photo-1674027444485-cec3da58eef4?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    type: 'online',
    category: 'Technology',
    distance: 10,
  },
  {
    title: 'Dump writing group weekly meetup',
    description: 'Dump writing group',
    date: new Date(2024, 2, 13, 11),
    image:
      'https://plus.unsplash.com/premium_photo-1678453146992-b80d66df9152?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    type: 'online',
    attendees: 77,
    category: 'Business',
    distance: 100,
  },
  {
    title: 'Over 40s, 50s, & 60s Senior Singles Chat, Meet & Dating Community',
    description: 'Over 40s, 50s, 60s Singles Chat, Meet & Dating Community',
    date: new Date(2024, 2, 14, 11),
    image:
      'https://plus.unsplash.com/premium_photo-1706005542509-a460d6efecb0?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    type: 'online',
    attendees: 140,
    category: 'Social Activities',
    distance: 75,
  },
  {
    title: 'All Nations - Manhattan Missions Church Bible Study',
    description: 'Manhattan Bible Study Meetup Group',
    date: new Date(2024, 2, 14, 11),
    image:
      'https://plus.unsplash.com/premium_photo-1679488248784-65a638a3d3fc?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    type: 'offline',
    category: 'Health and Wellbeing',
    distance: 15,
  },
]

const eventContainer = document.querySelector('.event-container')
function eventList(eventArr) {
  eventArr.forEach(event => {
    const divCard = document.createElement('div')
    divCard.classList.add('div-card')
    divCard.innerHTML = `
                <img src="${event.image}" alt="" class='img-event'>
                <div class='event-right'>
                    <p class='events-data'>${event.date}</p>
                    <h3 class='events-title'>${event.title}</h3>
                    <p class='events-text'>${event.category}</p>
                </div>
                
            `
    eventContainer.appendChild(divCard)
  })
}
eventList(eventsStore)

const krestik = document.querySelector('#close-button')
const box = document.querySelector('.event-map-box')
const blurBox = document.querySelector('.event-map-blur')
krestik.addEventListener('click', () => {
  if (box) {
    box.classList.add('hide-before')
  }
  if (blurBox) {
    blurBox.style.display = 'none'
  }
  if (krestik) {
    krestik.remove()
  }
})

//category
const categoryBtnSocial = document.getElementById('social')
const categoryBtnHobbies = document.getElementById('hobbies')
const categoryBtnHealth = document.getElementById('health')
const categoryBtnBusiness = document.getElementById('business')
const categoryBtnTechnology = document.getElementById('technology')

categoryBtnSocial.addEventListener('click', () => {
  const socialEvents = eventsStore.filter(
    event => event.category === 'Social Activities'
  )
  eventList(socialEvents)
})
categoryBtnHobbies.addEventListener('click', () => {
  const hobbiesEvents = eventsStore.filter(
    event => event.category === 'Hobbies and Passions'
  )
  eventList(hobbiesEvents)
})
categoryBtnHealth.addEventListener('click', () => {
  const healthEvents = eventsStore.filter(
    event => event.category === 'Health and Wellbeing'
  )
  eventList(healthEvents)
})
categoryBtnBusiness.addEventListener('click', () => {
  const businessEvents = eventsStore.filter(
    event => event.category === 'Business'
  )
  eventList(businessEvents)
})
categoryBtnTechnology.addEventListener('click', () => {
  const technologyEvents = eventsStore.filter(
    event => event.category === 'Technology'
  )
  eventList(technologyEvents)
})

//distance
const distanceBtn5 = document.getElementById('5')
const distanceBtn10 = document.getElementById('10')
const distanceBtn15 = document.getElementById('15')
const distanceBtn25 = document.getElementById('25')
const distanceBtn50 = document.getElementById('50')
const distanceBtn75 = document.getElementById('75')
const distanceBtn100 = document.getElementById('100')

distanceBtn5.addEventListener('click', () => {
  const distanceEvents5 = eventsStore.filter(event => event.distance === 5)
  eventList(distanceEvents5)
})
distanceBtn10.addEventListener('click', () => {
  const distanceEvents10 = eventsStore.filter(event => event.distance === 10)
  eventList(distanceEvents10)
})
distanceBtn15.addEventListener('click', () => {
  const distanceEvents15 = eventsStore.filter(event => event.distance === 15)
  eventList(distanceEvents15)
})
distanceBtn25.addEventListener('click', () => {
  const distanceEvents25 = eventsStore.filter(event => event.distance === 25)
  eventList(distanceEvents25)
})
distanceBtn50.addEventListener('click', () => {
  const distanceEvents50 = eventsStore.filter(event => event.distance === 50)
  eventList(distanceEvents50)
})
distanceBtn75.addEventListener('click', () => {
  const distanceEvents75 = eventsStore.filter(event => event.distance === 75)
  eventList(distanceEvents75)
})
distanceBtn100.addEventListener('click', () => {
  const distanceEvents100 = eventsStore.filter(event => event.distance === 100)
  eventList(distanceEvents100)
})

//type
const typeBtnOnline = document.getElementById('online')
const typeBtnOffline = document.getElementById('offline')

typeBtnOnline.addEventListener('click', () => {
  const onlineEvents = eventsStore.filter(event => event.type === 'online')
  eventList(onlineEvents)
})
typeBtnOffline.addEventListener('click', () => {
  const offlineEvents = eventsStore.filter(event => event.type === 'offline')
  eventList(offlineEvents)
})

//day
const dayBtn = document.getElementById('day')
dayBtn.addEventListener('click', () => {
  const allEventsSorted = [...eventsStore].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  )
  eventList(allEventsSorted)
})

//reset
// const resetBtn = document.getElementById('reset')
// resetBtn.addEventListener('click', () => {
//   eventList(eventsStore)
// })
