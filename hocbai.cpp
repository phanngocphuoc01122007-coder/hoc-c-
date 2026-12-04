#include <iostream>             // để sử dụng cout,cin để nhập xuất dữ liệu.
#include <string>               // Sử dụng kiểu dữ liệu chuỗi string.
#include <cstdlib>              // Sử dụng rand(), srand(), system().
#include <ctime>                // Sử dụng time() để lấy thời gian hiện tại.
#include<windows.h>             // thư viện chứa các hàm hỗ trợ làm việc với hệ điều hành Windows. thư viện chứa các hàm hỗ trợ làm việc với hệ điều hành Windows.
                                // Thư viện này cung cấp hàm SetConsoleOutputCP() và SetConsoleCP().
#include<cctype>


using namespace std;            

bool isValidName(string name) {         // lệnh true false isValidName để xem ng dùng có nhập tên ko
    if (name.empty()) {                 // ktra hàm có rỗng ko nếu có thì trả về false ko thì true
        return false;
    }
    for (char c : name){
        if(!isalpha(c) && c !=' '){
            return false;
        }
    }
    return true;
}
int main(){
    SetConsoleOutputCP(CP_UTF8);   // thiết lập bảng mã đầu ra của cửa sổ Console
    SetConsoleCP(CP_UTF8);         // mã code page 65001, đại diện cho UTF-8.
                                   // giúp console hiện thị dấu tiếng việt đúng cách

    string name1, name2;
    char choice;

    do {
        system ("cls");
        cout << "LADY AND GENTLEMAN <3\n";
        cout << "------ WELCOME TO ------\n";
        cout <<"CHƯƠNG TRÌNH BÓI TÌNH YÊU\n";
        cout <<"-------------------------\n";
        cout <<" CHÚC BẠN SỬ DỤNG VUI VẺ\n";
        cout <<"------ LOVE YOU <3 ------\n";
        
            
       do { 
        cout <<"nhập tên bạn: ";
        getline (cin,name1);
        
        if (!isValidName(name1)) {
            cout << "LỖI! bạn chưa nhập tên hoặc nội dung sai, mời bạn nhập lại.\n";

        }
       }while(!isValidName(name1));

       do{
        cout <<"nhập tên đối tượng " << name1 << " muốn xem: ";
        getline (cin,name2);

        if (!isValidName(name2)) {
            cout<< "LỖI! Bạn chưa nhập tên hoặc nội dung sai, mời bạn nhập lại.\n";
        }

       }while(!isValidName(name2));

        int totallength = name1.length() + name2.length();

        srand(time(0));

        int LoveScore = 50 + (totallength +rand()) % 51;

        cout << "\n-----------------------------------\n";
        cout << " Đang tính toán duy nhất cho " << name1 << " và " << name2 <<"...\n";
        cout << "=> ĐỘ HỢP NHAU LÀ: " << LoveScore << "% <=\n";
        
        if (LoveScore >= 90) {
            cout << "Lời khen: Hai Ku sinh ra là để cho nhau! TUYỆT VỜI!\n";
        } else if (LoveScore >=75) {
            cout << "Lời khen: ĐƯỢC PHẾT ĐẤY MẤY THK KU, Cố Gắng Phát Huy nhé MẤY THK NHÓC :))!\n";
        } else if (LoveScore >=60) {
            cout << " CŨNG ĐƯỢC PHẾT! Cần thêm thời gian tìm hiểu và nhượng nhịn nhau nhé ;)\n";
        } else {
            cout << "HẾT CỨU: lốp là chính EM ÊY >:)\n";
        }
        cout << "-----------------------------------\n";

        cout <<" cốt có muốn thử lại không cốt?(y/n) mà chắc j họ đã iuu :)): ";
        cin >> choice;
        cin.ignore();

    } while (choice == 'y' || choice == 'y');
    
    cout << "\ncảm ơn mấy thằng Ku đã thử chương trình này\n";
    return 0;
}