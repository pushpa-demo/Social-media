


$(document).ready(function () {
           function validateMobile() {
  const mobile = this.value; 
  const regex = /^[6-9]\d{9}$/; 
  const message = $('#message'); 

  if (regex.test(mobile)) {
    message.text('Valid mobile number')
           .removeClass('error')
           .addClass('valid');
  } else {
    message.text('Invalid mobile number')
           .removeClass('valid')
           .addClass('error');
  }

  
  setTimeout(() => {
    message.text('').removeClass('valid error');
  }, 3000);
}

$('#phone').on('input', validateMobile);
        });


$(document).ready(function(){


    $('#dob').on('change',function(){
        const dobInput = $(this).val();

        if(!dobInput)
        {
            $('#age').val('Please enter a valid date');
            return;
        }

        let today = new Date();
        let dob = new Date(dobInput);

        let age = today.getFullYear() - dob.getFullYear();
        let month = today.getMonth() - dob.getMonth();
        let day = today.getDate() - dob.getDate();

        if(month < 0 || (month === 0 && day < 0)){
            age--;
        }
        $('#age').val(age);
    });
    $('#myForm').on('submit',function(event){
        event.preventDefault();
        alert('Form is submitted');
        $('#myForm')[0].reset();
        $('#age').val('');
    });

});

   
