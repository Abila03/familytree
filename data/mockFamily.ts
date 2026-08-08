import { FamilyMember } from '../types/family';

export const initialFamilyData: FamilyMember = {
  id: '1',
  name: 'H. Raden Soewito',
  relationTitle: 'Kakek Buyut',
  gender: 'male',
  birthDate: '1935-04-12',
  deathDate: '2010-08-20',
  avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
  bio: 'Pendiri keluarga besar Soewito. Pengusaha tekstil di Surakarta.',
  spouse: {
    id: '2',
    name: 'Hj. Siti Aminah',
    relationTitle: 'Nenek Buyut',
    gender: 'female',
    birthDate: '1940-02-18',
    deathDate: '2018-11-05',
    avatarUrl: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=200',
    bio: 'Pendidik dan aktif dalam kegiatan sosial keagamaan.'
  },
  children: [
    {
      id: '3',
      name: 'Bambang Soewito',
      relationTitle: 'Ayah / Paman',
      gender: 'male',
      birthDate: '1965-06-15',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
      bio: 'Anak sulung. Insinyur sipil dan pecinta seni ukir.',
      spouse: {
        id: '4',
        name: 'Sri Wahyuni',
        relationTitle: 'Ibu / Bibi',
        gender: 'female',
        birthDate: '1968-09-22',
        avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
        bio: 'Guru Bahasa Indonesia purna tugas.'
      },
      children: [
        {
          id: '5',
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
          id: '8',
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
      id: '9',
      name: 'Dewi Anggraini Soewito',
      relationTitle: 'Bibi',
      gender: 'female',
      birthDate: '1970-10-30',
      avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
      bio: 'Anak kedua. Dosen Ekonomi Pembangunan.',
      spouse: {
        id: '10',
        name: 'Hendra Wijaya',
        relationTitle: 'Paman',
        gender: 'male',
        birthDate: '1968-05-12',
        avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
        bio: 'Arsitek.'
      },
      children: [
        {
          id: '11',
          name: 'Rizky Wijaya',
          relationTitle: 'Keponakan',
          gender: 'male',
          birthDate: '1999-08-19',
          avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200',
          bio: 'Mahasiswa Pascasarjana.'
        }
      ]
    }
  ]
};
