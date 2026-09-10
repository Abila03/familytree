import { FamilyMember } from '../types/family';

export const initialFamilyData: FamilyMember = {
  id: '1',
  name: 'M. Ahjat Ishaq',
  relationTitle: 'Mbah Kung',
  gender: 'male',
  birthDate: '1937-07-15',
  avatarUrl: '',
  bio: 'Pendiri keluarga besar Bani Ahjat. Kelahiran Keboan, Jombang, Jawa Timur. Pensiunan Dosen di Jember.',
  spouse: {
    id: '2',
    name: 'Fatchijjah',
    relationTitle: 'Mbah Uti',
    gender: 'female',
    birthDate: '1941-04-18',
    deathDate: '2021-06-21',
    avatarUrl: '',
    bio: 'Kelahiran Bugul, Pasuruan, Jawa Timur. Pendidik dan aktif dalam kegiatan sosial keagamaan.'
  },
  children: [
    {
      id: '3',
      name: 'M. Aflah Farobi',
      relationTitle: 'Pakde Aflah',
      gender: 'male',
      birthDate: '1965-06-15',
      avatarUrl: '',
      bio: 'Anak sulung. Insinyur sipil dan pecinta seni ukir.',
      spouse: {
        id: '4',
        name: 'Listyawati Widianingsih',
        relationTitle: 'Bude Lilis',
        gender: 'female',
        birthDate: '1968-09-22',
        avatarUrl: '',
        bio: 'Guru Bahasa Indonesia purna tugas.'
      },
      children: [
        {
          id: '15',
          name: 'Aditya Pratama Soewito',
          relationTitle: 'Anak Sulung',
          gender: 'male',
          birthDate: '1992-03-10',
          avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
          bio: 'Software Engineer di Jakarta.',
          spouse: {
            id: '6',
            name: 'Nadia Utami',
            relationTitle: 'Istri',
            gender: 'female',
            birthDate: '1994-07-14',
            avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
            bio: 'Desainer Grafis.'
          },
          children: [
            {
              id: '7',
              name: 'Kenzo Rayhan Soewito',
              relationTitle: 'Cucu',
              gender: 'male',
              birthDate: '2021-11-05',
              avatarUrl: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=200',
              bio: 'Cucu pertama Aditya & Nadia.'
            }
          ]
        },
        {
          id: '16',
          name: 'Anisa Rahma Soewito',
          relationTitle: 'Anak Bungsu',
          gender: 'female',
          birthDate: '1997-12-01',
          avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200',
          bio: 'Dokter muda di RSUD Bandung.'
        },
        {
          id: '17',
          name: 'Aditya Pratama Soewito',
          relationTitle: 'Anak Sulung',
          gender: 'male',
          birthDate: '1992-03-10',
          avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
          bio: 'Software Engineer di Jakarta.'
        },
      ]
    },
    {
      id: '5',
      name: 'M. Askal Fansuri',
      relationTitle: 'Ayah/Pakde Askal',
      gender: 'male',
      birthDate: '1965-06-15',
      avatarUrl: '',
      bio: 'Anak sulung. Insinyur sipil dan pecinta seni ukir.',
      spouse: {
        id: '6',
        name: 'Sri Wahyuni',
        relationTitle: 'Ibu / Bibi',
        gender: 'female',
        birthDate: '1968-09-22',
        avatarUrl: '',
        bio: 'Guru Bahasa Indonesia purna tugas.'
      },
      children: [
        {
          id: '18',
          name: 'Aditya Pratama Soewito',
          relationTitle: 'Anak Sulung',
          gender: 'male',
          birthDate: '1992-03-10',
          avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
          bio: 'Software Engineer di Jakarta.',
          spouse: {
            id: '6',
            name: 'Nadia Utami',
            relationTitle: 'Istri',
            gender: 'female',
            birthDate: '1994-07-14',
            avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
            bio: 'Desainer Grafis.'
          },
          children: [
            {
              id: '7',
              name: 'Kenzo Rayhan Soewito',
              relationTitle: 'Cucu',
              gender: 'male',
              birthDate: '2021-11-05',
              avatarUrl: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=200',
              bio: 'Cucu pertama Aditya & Nadia.'
            }
          ]
        },
        {
          id: '19',
          name: 'Anisa Rahma Soewito',
          relationTitle: 'Anak Bungsu',
          gender: 'female',
          birthDate: '1997-12-01',
          avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200',
          bio: 'Dokter muda di RSUD Bandung.'
        }
      ]
    },
    {
      id: '7',
      name: 'Madaam Anieq Fatati',
      relationTitle: 'Tante Anieq',
      gender: 'female',
      birthDate: '1968-12-05',
      avatarUrl: '',
      bio: 'Anak ketiga. Dosen Ekonomi Pembangunan.',
      spouse: {
        id: '8',
        name: 'Sugeng Nurdiyono',
        relationTitle: 'Om Sugeng',
        gender: 'male',
        birthDate: '1966-11-26',
        avatarUrl: '',
        bio: 'Arsitek.'
      },
      children: [
        {
          id: '11',
          name: 'Muhamad Aqiem Nuroddin',
          relationTitle: 'Aqiem',
          gender: 'male',
          birthDate: '1995-07-06',
          avatarUrl: '',
          bio: 'Mahasiswa Pascasarjana.'
        },
        {
          id: '12',
          name: 'Muhamad Abila Nurrodin',
          relationTitle: 'Abila',
          gender: 'male',
          birthDate: '2004-06-03',
          avatarUrl: '',
          bio: 'Mahasiswa Pascasarjana.'
        }
      ]
    }
  ]
};
