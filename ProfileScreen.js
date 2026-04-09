import React from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ImageBackground, 
  Image, 
  TouchableOpacity, 
  SafeAreaView, 
  Dimensions,
  StatusBar
} from 'react-native';

// Lấy chiều cao màn hình để tối ưu layout
const { width, height } = Dimensions.get('window');

// 1. KHAI BÁO ASSETS LOCAL (Tùng đảm bảo file đã nằm trong assets/icons nhé)
const Icons = {
  // Bộ Icon chức năng (Union.png, Disc.png, v.v.)
  Heart: require('./assets/icons/Union.png'),
  Comment: require('./assets/icons/Union1.png'),
  Share: require('./assets/icons/Union2.png'),
  Disc: require('./assets/icons/Disc.png'),
  MusicNote: require('./assets/icons/MusicIcon.png'),
  
  // Bộ Icon thanh Navigation dưới cùng
  Home: require('./assets/icons/HomeSolidIcon.png'),
  Search: require('./assets/icons/SearchIcon.png'),
  PlusButton: require('./assets/icons/ButtonShape.png'),
  Message: require('./assets/icons/MessageStrokeIcon.png'),
  Account: require('./assets/icons/AccountStrokeIcon.png'),

  // 2 HÌNH ẢNH QUAN TRỌNG NHẤT BẠN GỬI Ở MÀN HÌNH TRƯỚC
  Avatar: require('./assets/icons/Ellipse2.png'),       // Ảnh Craig Love chơi đàn
  background: require('./assets/icons/Background2.jpg') // Ảnh nền chính
};

export default function App() {
  return (
    <View style={styles.container}>
      {/* Ẩn thanh trạng thái hệ thống để full màn hình */}
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      {/* A. PHẦN NỀN CHÍNH (Dùng Background2.jpg) */}
      <ImageBackground 
        source={Icons.background} 
        style={styles.background}
        resizeMode="cover"
      >
        <SafeAreaView style={styles.overlay}>
          
          {/* 1. HEADER TỐP: Following | For You */}
          <View style={styles.topHeader}>
            <TouchableOpacity>
              <Text style={styles.topText}>Following</Text>
            </TouchableOpacity>
            <View style={styles.verticalDivider} />
            <TouchableOpacity>
              {/* Tab 'For You' đang active (in đậm, rõ nét) */}
              <Text style={[styles.topText, styles.activeText]}>For You</Text>
            </TouchableOpacity>
          </View>

          {/* 2. SIDEBAR BÊN PHẢI: Các nút tương tác */}
          <View style={styles.rightSidebar}>
            {/* Avatar Profile (Dùng Ellipse2.png) */}
            <View style={styles.avatarContainer}>
              <Image 
                source={Icons.Avatar} 
                style={styles.avatar} 
              />
              {/* Nút Follow (+) màu hồng */}
              <View style={styles.followPlus}>
                <Text style={styles.plusSymbol}>+</Text>
              </View>
            </View>

            {/* Các nút Like, Comment, Share (Dùng dữ liệu thật từ ảnh) */}
            <SidebarItem icon={Icons.Heart} label="328.7K" />
            <SidebarItem icon={Icons.Comment} label="578" />
            <SidebarItem icon={Icons.Share} label="Share" />

            {/* Đĩa nhạc quay góc dưới */}
            <View style={styles.discContainer}>
              <Image source={Icons.Disc} style={styles.discIcon} />
            </View>
          </View>

          {/* 3. THÔNG TIN VIDEO PHÍA DƯỚI (Dùng dữ liệu thật từ ảnh) */}
          <View style={styles.videoDetails}>
            <Text style={styles.author}>@craig_love</Text>
            <Text style={styles.description}>
              The most satisfying Job #fyp #satisfying #roadmarking
            </Text>
            {/* Tên bài hát */}
            <View style={styles.musicContainer}>
              <Image source={Icons.MusicNote} style={styles.musicIcon} resizeMode="contain" />
              <Text style={styles.musicText} numberOfLines={1}>
                Roddy Roundicch - The Rou
              </Text>
            </View>
          </View>

        </SafeAreaView>
      </ImageBackground>

      {/* B. THANH ĐIỀU HƯỚNG DƯỚI CÙNG (Cố định màu đen) */}
      <View style={styles.bottomBar}>
        {/* Nút Home đang active (màu trắng) */}
        <NavItem icon={Icons.Home} label="Home" active />
        <NavItem icon={Icons.Search} label="Discover" />
        
        {/* Nút Plus trung tâm (Dùng ButtonShape.png) */}
        <TouchableOpacity style={styles.mainButton}>
          <Image source={Icons.PlusButton} style={styles.plusImage} resizeMode="contain" />
        </TouchableOpacity>
        
        <NavItem icon={Icons.Message} label="Inbox" />
        <NavItem icon={Icons.Account} label="Me" />
      </View>
    </View>
  );
}

// --- CÁC COMPONENT HỖ TRỢ (REUSABLE) ---

// Component cho các nút ở sidebar bên phải
const SidebarItem = ({ icon, label }) => (
  <TouchableOpacity style={styles.sidebarItem}>
    <Image source={icon} style={styles.sidebarIcon} resizeMode="contain" />
    <Text style={styles.sidebarLabel}>{label}</Text>
  </TouchableOpacity>
);

// Component cho các nút ở thanh navigation dưới
const NavItem = ({ icon, label, active }) => (
  <TouchableOpacity style={styles.navItem}>
    <Image 
      source={icon} 
      style={[styles.navIcon, { opacity: active ? 1 : 0.6 }]} 
      resizeMode="contain" 
    />
    <Text style={[styles.navLabel, { color: active ? 'white' : '#888' }]}>{label}</Text>
  </TouchableOpacity>
);

// --- STYLESHEET ---

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: 'black' 
  },
  background: { 
    width, 
    // Chiều cao nền = chiều cao máy - chiều cao bottom bar
    height: height - 85,
  },
  overlay: { 
    flex: 1 
  },
  
  // Header (Top Tabs)
  topHeader: { 
    flexDirection: 'row', 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginTop: StatusBar.currentHeight ? StatusBar.currentHeight + 10 : 20, // Tối ưu cho cả Android full screen
  },
  topText: { 
    color: 'white', 
    fontSize: 17, 
    opacity: 0.6, 
    marginHorizontal: 15 
  },
  activeText: { 
    opacity: 1, 
    fontWeight: 'bold' 
  },
  verticalDivider: { 
    width: 1, 
    height: 12, 
    backgroundColor: 'white', 
    opacity: 0.2 
  },

  // Sidebar (Right Actions)
  rightSidebar: { 
    position: 'absolute', 
    right: 10, 
    bottom: 30, // Đẩy lên trên phần video details
    alignItems: 'center',
    zIndex: 10, // Đảm bảo nổi lên trên
  },
  avatarContainer: { 
    marginBottom: 25 
  },
  avatar: { 
    width: 50, 
    height: 50, 
    borderRadius: 25, 
    borderWidth: 1.5, // Viền trắng đậm hơn chút cho giống mẫu
    borderColor: 'white' 
  },
  followPlus: { 
    position: 'absolute', 
    bottom: -8, 
    backgroundColor: '#FF0050', // Màu hồng TikTok
    width: 21, 
    height: 21, 
    borderRadius: 10.5, 
    justifyContent: 'center', 
    alignItems: 'center', 
    alignSelf: 'center' 
  },
  plusSymbol: { 
    color: 'white', 
    fontSize: 15, 
    fontWeight: 'bold',
    marginTop: -1 // Căn chỉnh chữ + vào giữa
  },
  sidebarItem: { 
    alignItems: 'center', 
    marginBottom: 22 
  },
  sidebarIcon: { 
    width: 34, 
    height: 34 
  },
  sidebarLabel: { 
    color: 'white', 
    fontSize: 12, 
    marginTop: 5, 
    fontWeight: '600',
    textShadowColor: 'rgba(0, 0, 0, 0.5)', // Thêm bóng nhẹ cho chữ dễ đọc
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 1,
  },
  discContainer: { 
    marginTop: 12 
  },
  discIcon: { 
    width: 48, 
    height: 48 
  },

  // Video Info (Bottom Left)
  videoDetails: { 
    position: 'absolute', 
    left: 15, 
    bottom: 30, 
    width: '78%' 
  },
  author: { 
    color: 'white', 
    fontWeight: 'bold', 
    fontSize: 17, 
    marginBottom: 10 
  },
  description: { 
    color: 'white', 
    fontSize: 15, 
    lineHeight: 21, // Tăng line height cho dễ đọc caption dài
    marginBottom: 15 
  },
  musicContainer: { 
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  musicIcon: { 
    width: 18, 
    height: 18, 
    marginRight: 10 
  },
  musicText: { 
    color: 'white', 
    fontSize: 14,
    width: '90%', 
  },

  bottomBar: { 
    height: 85, // Chiều cao cố định
    flexDirection: 'row', 
    backgroundColor: 'black', 
    borderTopWidth: 0.5, 
    borderTopColor: '#222', // Viền mờ hơn chút
    paddingBottom: 25 
  },
  navItem: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  navIcon: { 
    width: 26, 
    height: 26 
  },
  navLabel: { 
    fontSize: 10, 
    marginTop: 4 
  },
  mainButton: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  plusImage: { 
    width: 46, 
    height: 32 
  }
});