export const services = [
 {title:'Surat Pengantar',desc:'Pengantar ke kelurahan atau instansi',icon:'file'},
 {title:'Surat Keterangan Domisili',desc:'Keterangan tempat tinggal',icon:'home'},
 {title:'Pengantar SKCK',desc:'Keperluan administrasi kepolisian',icon:'shield'},
 {title:'Pengantar Administrasi Keluarga',desc:'Keperluan data kependudukan',icon:'users'},
]
export const initialData = {
 user:{name:'Andi Pratama',phone:'08xx-xxxx-1234',address:'Jl. Melati No. 12',rt:'003',rw:'005'},
 letters:[
 {id:'ADM-001',title:'Surat Pengantar',name:'Andi Pratama',rt:'003',date:'18 Des 2026',status:'Diproses',purpose:'Keperluan administrasi pekerjaan'},
 {id:'ADM-002',title:'Surat Keterangan Domisili',name:'Andi Pratama',rt:'003',date:'10 Des 2026',status:'Selesai',purpose:'Pembaruan data domisili'},
 ],
 aspirations:[
 {id:'ASP-001',title:'Perbaikan lampu jalan',category:'Infrastruktur',description:'Lampu jalan dekat pertigaan Blok B sudah tidak menyala. Mohon diperiksa agar warga lebih aman saat malam.',name:'Andi Pratama',rt:'003',date:'19 Des 2026',status:'Ditindaklanjuti',votes:24,voted:false,visibility:'Publik'},
 {id:'ASP-002',title:'Penambahan tempat sampah',category:'Kebersihan',description:'Usulan penempatan tempat sampah terpilah di dekat taman bersama.',name:'Warga RT 002',rt:'002',date:'16 Des 2026',status:'Diajukan',votes:12,voted:false,visibility:'Publik'},
 ],
 incidents:[
 {id:'INS-001',title:'Kehilangan barang',category:'Kehilangan',description:'Terdapat laporan kehilangan barang di sekitar fasilitas umum. Informasi masih dalam pemeriksaan.',location:'Taman lingkungan',name:'Warga RT 003',rt:'003',date:'19 Des 2026',status:'Dalam verifikasi',urgent:false},
 ],
 announcements:[
 {id:'INF-001',title:'Kerja bakti lingkungan',category:'Agenda',description:'Mari bersama bersihkan saluran air dan area taman. Bawa alat kebersihan masing-masing.',date:'27 Des 2026',time:'07.00 WIB',location:'Taman RW 005',icon:'calendar'},
 {id:'INF-002',title:'Jadwal pengangkutan sampah',category:'Pengumuman',description:'Pengangkutan sampah dilakukan setiap Senin, Rabu, dan Jumat. Mohon letakkan sampah sebelum pukul 07.00.',date:'18 Des 2026',icon:'megaphone'},
 {id:'INF-003',title:'Rapat koordinasi warga',category:'Agenda',description:'Pembahasan rencana kegiatan dan evaluasi pelayanan lingkungan. Seluruh warga dipersilakan hadir.',date:'30 Des 2026',time:'19.30 WIB',location:'Balai warga',icon:'users'},
 ],
 residents:[
 {id:'W-001',name:'Andi Pratama',rt:'003',address:'Jl. Melati No. 12',status:'Terverifikasi'},
 {id:'W-002',name:'Siti Rahma',rt:'002',address:'Jl. Kenanga No. 7',status:'Terverifikasi'},
 {id:'W-003',name:'Budi Santoso',rt:'001',address:'Jl. Mawar No. 5',status:'Menunggu verifikasi'},
 {id:'W-004',name:'Dewi Lestari',rt:'003',address:'Jl. Melati No. 8',status:'Terverifikasi'},
 {id:'W-005',name:'Rina Anggraini',rt:'003',address:'Jl. Melati No. 21',status:'Menunggu verifikasi'},
 ],
 dues:[{id:'IUR-001',month:'Desember 2026',amount:50000,status:'Belum dibayar'},{id:'IUR-002',month:'November 2026',amount:50000,status:'Lunas'},{id:'IUR-003',month:'Oktober 2026',amount:50000,status:'Lunas'}],
}
export const dateNow=()=>new Date().toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'});
export const money=n=>n.toLocaleString('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0});
export function loadData(){try{const data=localStorage.getItem('wargahub-demo-v1');return data?{...initialData,...JSON.parse(data)}:initialData}catch{return initialData}}
